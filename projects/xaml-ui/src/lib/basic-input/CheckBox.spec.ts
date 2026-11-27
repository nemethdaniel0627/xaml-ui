import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckBoxComponent } from './CheckBox';
import { ToggleSwitchComponent } from './ToggleSwitch';

@Component({
  imports: [CheckBoxComponent, ToggleSwitchComponent],
  template: `<CheckBox [(IsChecked)]="Checked">Label</CheckBox>
    <CheckBox AutomationProperties-Name="Select"/>
    <ToggleSwitch [(IsChecked)]="Switched">Switch</ToggleSwitch>`
})
class Host {
  Checked: boolean | null = false;
  Switched: boolean | null = false;
}

describe('CheckBox', () => {
  let fixture: ComponentFixture<Host>;
  let input: HTMLInputElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('CheckBox input');
  });

  it('keeps its native input focusable, named by its content', () => {
    input.focus();
    expect(document.activeElement).toBe(input);
    expect(getComputedStyle(input).display).not.toBe('none');
    expect(input.closest('label')?.textContent?.trim()).toBe('Label');
  });

  it('names a box without content from AutomationProperties-Name', () => {
    let named = fixture.nativeElement.querySelectorAll('CheckBox input')[1] as HTMLInputElement;
    expect(named.getAttribute('aria-label')).toBe('Select');
  });

  it('does not put its glyph into its text', () => {
    fixture.componentInstance.Checked = true;
    fixture.detectChanges();
    expect((fixture.nativeElement.querySelector('CheckBox') as HTMLElement).textContent?.trim()).toBe('Label');
  });

  it('toggles from its input (a click or Space)', () => {
    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Checked).toBeTrue();
    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Checked).toBeFalse();
  });

  it('shows indeterminate when set to null, and a click unchecks it (WinUI)', () => {
    fixture.componentInstance.Checked = null;
    fixture.detectChanges();
    expect(input.indeterminate).toBeTrue();
    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Checked).toBeFalse();
    expect(input.checked).withContext('the input follows the unchecked state').toBeFalse();
    expect(input.indeterminate).toBeFalse();
  });

  it('toggles a ToggleSwitch, which shares its input', () => {
    let toggle = fixture.nativeElement.querySelector('ToggleSwitch input') as HTMLInputElement;
    toggle.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Switched).toBeTrue();
  });
});