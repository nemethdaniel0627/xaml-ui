import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TextBoxComponent } from './TextBox';

@Component({
  imports: [TextBoxComponent],
  template: `<TextBox AutomationProperties-Name="Search templates" />
    <TextBox TextWrapping="Wrap" AutomationProperties-Name="Description" />`
})
class Host {
}

describe('TextBox', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
  });

  it('names its input from AutomationProperties-Name', () => {
    let input = fixture.nativeElement.querySelector('TextBox input') as HTMLInputElement;
    expect(input.getAttribute('aria-label')).toBe('Search templates');
  });

  it('names its textarea when it wraps', () => {
    let area = fixture.nativeElement.querySelector('TextBox textarea') as HTMLTextAreaElement;
    expect(area.getAttribute('aria-label')).toBe('Description');
  });
});
