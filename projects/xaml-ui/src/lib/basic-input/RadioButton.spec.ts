import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RadioButtonComponent, RadioButtonGroupComponent } from './RadioButton';

@Component({
  imports: [RadioButtonComponent, RadioButtonGroupComponent],
  template: `<RadioButtonGroup (ValueChange)="Value = $event">
      <RadioButton Value="all">All</RadioButton>
      <RadioButton Value="some">Some</RadioButton>
    </RadioButtonGroup>
    <RadioButton Group="availability" Value="none" AutomationProperties-Name="Not available" />`
})
class Host {
  Value: any = null;
}

describe('RadioButton', () => {
  let fixture: ComponentFixture<Host>;
  let inputs: HTMLInputElement[];

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    inputs = Array.from(fixture.nativeElement.querySelectorAll('RadioButton input'));
  });

  it('keeps its native input focusable, named by its content', () => {
    inputs[0].focus();
    expect(document.activeElement).toBe(inputs[0]);
    expect(getComputedStyle(inputs[0]).display).not.toBe('none');
    expect(inputs[0].closest('label')?.textContent?.trim()).toBe('All');
  });

  it('names a button without content from AutomationProperties-Name', () => {
    expect(inputs[2].getAttribute('aria-label')).toBe('Not available');
    expect(inputs[2].closest('label')?.textContent?.trim()).toBe('');
  });

  it('checks one button of a group at a time', () => {
    inputs[0].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Value).toBe('all');

    inputs[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Value).toBe('some');
    expect(inputs[0].checked).toBeFalse();
  });

  it('keeps a button of another group out of it', () => {
    expect(inputs[2].getAttribute('name')).toBe('availability');
    expect(inputs[0].getAttribute('name')).not.toBe('availability');
  });
});
