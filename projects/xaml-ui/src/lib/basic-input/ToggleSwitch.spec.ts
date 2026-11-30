import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToggleSwitchComponent } from './ToggleSwitch';

@Component({
  imports: [ToggleSwitchComponent],
  template: `<ToggleSwitch [(IsChecked)]="Shown">Show finished</ToggleSwitch>`
})
class Host {
  Shown: boolean | null = false;
}

describe('ToggleSwitch', () => {
  let fixture: ComponentFixture<Host>;
  let input: HTMLInputElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('ToggleSwitch input');
  });

  it('has the switch role on an input that is reachable', () => {
    expect(input.getAttribute('role')).toBe('switch');
    expect(getComputedStyle(input).display).not.toBe('none');

    input.focus();
    expect(document.activeElement).toBe(input);
  });

  it('is named by its content', () => {
    expect(input.closest('label')?.textContent?.trim()).toBe('Show finished');
  });

  it('reports and follows its checked state', () => {
    expect(input.checked).toBeFalse();

    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Shown).toBeTrue();
    expect(input.checked).toBeTrue();

    fixture.componentInstance.Shown = false;
    fixture.detectChanges();
    expect(input.checked).toBeFalse();
  });
});
