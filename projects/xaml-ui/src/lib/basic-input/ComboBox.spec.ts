import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComboBoxComponent } from './ComboBox';

interface IRule { Id: string; Name: string; }

const Fires: IRule[] = [{ Id: 'no-fire', Name: 'No fire' }, { Id: 'observed', Name: 'Observed fire only' }];
const Movement: IRule[] = [{ Id: 'no-entry', Name: 'No entry' }, { Id: 'escort', Name: 'Escorted only' }];

@Component({
  imports: [ComboBoxComponent],
  template: `<ComboBox [ItemSource]="Rules" [SelectedValue]="Rule" DisplayMemberPath="Name" SelectedValuePath="Id" (SelectedValueChange)="Rule = $event" />`
})
class Host {
  Rules = Fires;
  Rule: string | null = 'observed';
}

describe('ComboBox', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  function shown() {
    return (fixture.nativeElement.querySelector('ComboBox ItemContainer') as HTMLElement).textContent?.trim();
  }

  async function settle() {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  it('shows the value it is given', () => {
    expect(shown()).toBe('Observed fire only');
  });

  it('keeps its choice when its list and value change together', async () => {
    let host = fixture.componentInstance;
    host.Rules = Movement;
    host.Rule = 'escort';
    await settle();

    expect(host.Rule).toBe('escort');
    expect(shown()).toBe('Escorted only');
  });

  it('keeps its choice when the value comes before its list', async () => {
    let host = fixture.componentInstance;
    host.Rule = 'escort';
    host.Rules = Movement;
    await settle();

    expect(host.Rule).toBe('escort');
    expect(shown()).toBe('Escorted only');
  });

  it('clears its choice when the new list lacks it and no value comes', async () => {
    let host = fixture.componentInstance;
    host.Rules = Movement;
    await settle();

    expect(host.Rule).toBeNull();
  });

  it('keeps its choice after one made in its list', async () => {
    (fixture.nativeElement.querySelector('ComboBox DropDownButton') as HTMLElement).click();
    await settle();
    (document.querySelectorAll('FlyoutPresenter ItemContainer.item')[1] as HTMLElement).click();
    await settle();
    expect(fixture.componentInstance.Rule).toBe('observed');

    let host = fixture.componentInstance;
    host.Rules = Movement;
    host.Rule = 'escort';
    await settle();

    expect(host.Rule).toBe('escort');
    expect(shown()).toBe('Escorted only');
  });
});
