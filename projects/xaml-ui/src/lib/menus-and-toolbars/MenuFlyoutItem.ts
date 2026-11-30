import { CommonModule } from "@angular/common";
import { Component, EventEmitter, HostBinding, HostListener, Input, Output } from "@angular/core";
import { MenuFlyoutItemBase } from "./MenuFlyoutItemBase";

@Component({
  selector: 'MenuFlyoutItem',
  imports: [CommonModule],
  template: `<div class="icon" aria-hidden="true">{{Icon}}<ng-content select="[Icon]"/></div>
  <div class="text">{{Text}}</div>
  <div class="submenu-indicator"></div>`,
  styleUrl: 'MenuFlyoutItem.scss'
})
export class MenuFlyoutItemComponent extends MenuFlyoutItemBase {
  @Input() IsEnabled = true;
  @Input() Text = '';
  @Input() Icon?: string;
  @Output() Click = new EventEmitter();

  @HostBinding('attr.role')
  protected get role() {
    return 'menuitem';
  }

  //Focusable from the menu's arrow keys, not a tab stop; a disabled item takes no focus at all
  @HostBinding('attr.tabindex')
  protected get tabIndex() {
    return this.IsEnabled ? -1 : null;
  }

  @HostBinding('attr.aria-disabled')
  private get ariaDisabled() {
    return this.IsEnabled ? null : 'true';
  }

  @HostBinding('class.disabled')
  private get disabled() {
    return !this.IsEnabled;
  }

  @HostListener('click', [])
  protected onClick() {
    if (!this.IsEnabled) return;
    this.Click.emit();
  }
}