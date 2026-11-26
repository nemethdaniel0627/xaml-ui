import { Component, ContentChild, DoCheck, ElementRef, EventEmitter, HostBinding, HostListener, Input, Output, inject } from "@angular/core";
import { BorderComponent } from "../layout/Border";
import { HorizontalAlignment, ToAlignment, ToJustification, VerticalAlignment } from "../Common";
import { FlyoutBaseComponent } from "../primitives/FlyoutBase";
import { CommonModule } from "@angular/common";
import { TextBlockComponent } from "../text/TextBlock";

export const ButtonTemplate = `<TextBlock *ngIf="Content !== undefined" [Text]="Content"/>
  <ng-content/>`;

@Component({
  selector: 'Button',
  imports: [CommonModule, TextBlockComponent],
  template: ButtonTemplate,
  styleUrl: 'Button.scss'
})
export class ButtonComponent extends BorderComponent implements DoCheck {
  @Input() IsEnabled: boolean = true;
  @Input() Content?: string;

  /** Whether the button is in the tab order (WinUI's `IsTabStop`); it can still take the focus from code. */
  @Input() IsTabStop: boolean = true;

  @Output() Click = new EventEmitter();

  @Input() HorizontalContentAlignment: HorizontalAlignment = 'Center';
  @Input() VerticalContentAlignment: VerticalAlignment = 'Center';

  protected readonly _element: ElementRef<HTMLElement> = inject(ElementRef);

  //A native <button> brings its own focus, role and keys; a custom element gets them below
  private readonly _isNativeButton = this._element.nativeElement.tagName === 'BUTTON';

  @HostBinding('style.align-content')
  private get alignContent() {
    return ToAlignment(this.VerticalContentAlignment);
  }

  @HostBinding('style.justify-content')
  private get justifyContent() {
    return ToJustification(this.HorizontalContentAlignment);
  }

  @HostBinding('attr.type')
  private get type() {
    return this._isNativeButton ? 'button' : null;
  }

  protected get tabIndex(): string | null {
    if (this._isNativeButton) return this.IsTabStop ? null : '-1';
    if (!this.IsEnabled) return null;
    return this.IsTabStop ? '0' : '-1';
  }

  protected get role(): string | null {
    return this._isNativeButton ? null : 'button';
  }

  private get ariaDisabled() {
    return !this._isNativeButton && !this.IsEnabled ? 'true' : null;
  }

  //Attributes the button manages; one its owner set (a swatch's role="option", a roving tabindex) stays the owner's
  private readonly _ownAttributes = new Map<string, string | null>();
  private readonly _ownerAttributes = new Set(['role', 'tabindex', 'aria-disabled'].filter(p => this._element.nativeElement.hasAttribute(p)));

  private manageAttribute(name: string, value: string | null) {
    if (this._ownerAttributes.has(name)) return;

    let element = this._element.nativeElement;
    let current = element.getAttribute(name);
    if (this._ownAttributes.has(name) ? current !== this._ownAttributes.get(name) : current !== null) {
      this._ownerAttributes.add(name);
      return;
    }

    if (value === current) return;
    if (value === null) element.removeAttribute(name);
    else element.setAttribute(name, value);
    this._ownAttributes.set(name, value);
  }

  ngDoCheck() {
    this.manageAttribute('role', this.role);
    this.manageAttribute('tabindex', this.tabIndex);
    this.manageAttribute('aria-disabled', this.ariaDisabled);
  }

  @HostBinding('class.pressed')
  protected isPressed = false;

  @HostListener('pointerdown', ['$event'])
  protected onPointerDown(event: PointerEvent) {
    if (this.IsEnabled && event.button === 0) this.isPressed = true;
  }

  @HostListener('pointerup', ['$event'])
  @HostListener('pointercancel', ['$event'])
  @HostListener('pointerleave', ['$event'])
  protected onPointerUp(event: PointerEvent) {
    this.isPressed = false;
  }

  //Enter clicks at once, Space when it is released, as on a native button
  @HostListener('keydown', ['$event'])
  protected onKeyDown(event: KeyboardEvent) {
    if (this._isNativeButton || event.target !== this._element.nativeElement || !this.IsEnabled) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;

    event.preventDefault();
    if (event.key === ' ') {
      this.isPressed = true;
      return;
    }
    if (!event.repeat) this.onKeyboardClick();
  }

  @HostListener('keyup', ['$event'])
  protected onKeyUp(event: KeyboardEvent) {
    if (this._isNativeButton || event.target !== this._element.nativeElement || event.key !== ' ') return;

    event.preventDefault();
    if (!this.isPressed) return;

    this.isPressed = false;
    if (this.IsEnabled) this.onKeyboardClick();
  }

  /** A key clicked the button: by default the same as a click with the pointer. */
  protected onKeyboardClick() {
    this._element.nativeElement.click();
  }

  @HostBinding('attr.disabled')
  @HostBinding('class.disabled')
  private get disabled() {
    return this.IsEnabled ? undefined : true;
  }

  @HostBinding('class.flyout-open')
  private get flyoutOpen() {
    return this._flyout?.IsOpen;
  }

  @ContentChild('xaml-flyout')
  private _flyout?: FlyoutBaseComponent;

  @HostListener('click', ['$event'])
  protected onClick(event: Event) {
    if (!this.IsEnabled) return;

    this.Click.emit(event);
    this._flyout?.Show();
  }
}
