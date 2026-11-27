import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SplitButtonComponent } from './SplitButton';

@Component({
  imports: [SplitButtonComponent],
  template: `<SplitButton DropDownLabel="Choose another role" (Click)="Clicks = Clicks + 1"
      (DropDownClick)="Arrow = $any($event.currentTarget)">Objective?</SplitButton>
    <SplitButton>Plain</SplitButton>`
})
class Host {
  Clicks = 0;
  Arrow: HTMLElement | null = null;
}

describe('SplitButton', () => {
  let fixture: ComponentFixture<Host>;
  let split: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    split = fixture.nativeElement.querySelector('SplitButton');
  });

  it('names its arrow from DropDownLabel, More options by default', () => {
    expect(split.querySelector('DropDownButton')?.getAttribute('aria-label')).toBe('Choose another role');

    let plain = fixture.nativeElement.querySelectorAll('SplitButton')[1] as HTMLElement;
    expect(plain.querySelector('DropDownButton')?.getAttribute('aria-label')).toBe('More options');
  });

  it('raises Click from its main part only', () => {
    (split.querySelector('Button') as HTMLElement).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.Clicks).toBe(1);
    expect(fixture.componentInstance.Arrow).toBeNull();
  });

  it('raises DropDownClick from its arrow, with the arrow to open a menu at', () => {
    let arrow = split.querySelector('DropDownButton') as HTMLElement;
    arrow.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.Arrow).toBe(arrow);
    expect(fixture.componentInstance.Clicks).toBe(0);
  });

  it('is two tab stops', () => {
    //A <Button> element is a native button, in the tab order on its own; the arrow is a custom element
    let main = split.querySelector('Button') as HTMLElement;
    expect(main.tagName).toBe('BUTTON');
    expect(main.getAttribute('tabindex')).toBeNull();

    let arrow = split.querySelector('DropDownButton') as HTMLElement;
    expect(arrow.getAttribute('tabindex')).toBe('0');
    expect(arrow.getAttribute('role')).toBe('button');
  });
});
