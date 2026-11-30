import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToggleButtonComponent } from './ToggleButton';

@Component({
  imports: [ToggleButtonComponent],
  template: `<ToggleButton [(IsChecked)]="Checked">Avoid enemy fire</ToggleButton>`
})
class Host {
  Checked = false;
}

describe('ToggleButton', () => {
  let fixture: ComponentFixture<Host>;
  let button: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    button = fixture.nativeElement.querySelector('ToggleButton');
  });

  it('reports its state as aria-pressed', () => {
    expect(button.getAttribute('aria-pressed')).toBe('false');

    fixture.componentInstance.Checked = true;
    fixture.detectChanges();
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('is a tab stop with the button role', () => {
    expect(button.getAttribute('role')).toBe('button');
    expect(button.getAttribute('tabindex')).toBe('0');
  });

  it('toggles from a click and from Enter', () => {
    button.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Checked).toBeTrue();
    expect(button.getAttribute('aria-pressed')).toBe('true');

    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.Checked).toBeFalse();
    expect(button.getAttribute('aria-pressed')).toBe('false');
  });
});
