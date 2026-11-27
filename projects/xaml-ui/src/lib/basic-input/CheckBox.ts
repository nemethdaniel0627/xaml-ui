import { AfterViewChecked, Component, ElementRef, EventEmitter, Input, Output, ViewChild } from "@angular/core";
import { BorderComponent } from "../layout/Border";

@Component({
  selector: 'CheckBox',
  template: `<label class="container">
    <input #input type="checkbox" [attr.aria-label]="AutomationName" [checked]="IsChecked === true" [indeterminate]="IsChecked === null" (change)="onChange()" [disabled]="!IsEnabled">
    <div class="checkBox" aria-hidden="true">
      <div class="checkMark"></div>
    </div>
    <div class="content">
      <ng-content/>
    </div>
  </label>`,
  styleUrl: 'CheckBox.scss'
})
export class CheckBoxComponent extends BorderComponent implements AfterViewChecked {
  @Input() IsEnabled = true;

  /** The accessible name of the box (WinUI's `AutomationProperties.Name`), for a box with no content to name it. */
  @Input('AutomationProperties-Name') AutomationName?: string;

  private _isChecked: boolean | null = false;
  /** True when checked, false when not, null when indeterminate (shown as a dash). */
  get IsChecked(): boolean | null {
    return this._isChecked;
  }
  @Input() set IsChecked(value: boolean | null) {
    this._isChecked = value === undefined ? false : value;
  }
  /** The user toggled the box; a binding that sets `IsChecked` raises nothing. */
  @Output() IsCheckedChange = new EventEmitter<boolean | null>();

  @ViewChild('input')
  private _input?: ElementRef<HTMLInputElement>;

  //The native input has already toggled itself; indeterminate goes to unchecked, as on a WinUI two-state box
  protected onChange() {
    this.IsChecked = this.IsChecked === false;
    this.IsCheckedChange.emit(this.IsChecked);
  }

  //The input toggles itself, so it is put back whenever a binding kept the old value
  ngAfterViewChecked() {
    let input = this._input?.nativeElement;
    if (!input) return;

    input.checked = this.IsChecked === true;
    input.indeterminate = this.IsChecked === null;
  }
}