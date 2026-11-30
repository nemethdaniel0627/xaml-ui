import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ListViewComponent } from './ListView';

@Component({
  imports: [ListViewComponent],
  template: `<ListView [ItemSource]="Units" [SelectedIndex]="Selected" [IsItemClickEnabled]="AreClicksEnabled"
    (SelectedIndexChange)="Selected = $event" (ItemClick)="Clicked = $event" />`
})
class Host {
  Units = ['A Coy', 'B Coy', 'C Coy'];
  Selected = 1;
  AreClicksEnabled = false;
  Clicked = -1;
}

describe('ListView', () => {
  let fixture: ComponentFixture<Host>;
  let list: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideNoopAnimations()] });
    fixture = TestBed.createComponent(Host);
    await settle();
    list = fixture.nativeElement.querySelector('ListView');
  });

  async function settle() {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  function rows() {
    return Array.from(list.querySelectorAll<HTMLElement>('ItemContainer'));
  }

  it('is a listbox of options', () => {
    expect(list.getAttribute('role')).toBe('listbox');
    expect(rows().map(p => p.getAttribute('role'))).toEqual(['option', 'option', 'option']);
  });

  it('marks the row it has selected', async () => {
    expect(rows().map(p => p.getAttribute('aria-selected'))).toEqual(['false', 'true', 'false']);

    fixture.componentInstance.Selected = 2;
    await settle();
    expect(rows().map(p => p.getAttribute('aria-selected'))).toEqual(['false', 'false', 'true']);
  });

  it('selects the row clicked', async () => {
    rows()[0].click();
    await settle();

    expect(fixture.componentInstance.Selected).toBe(0);
    expect(rows()[0].getAttribute('aria-selected')).toBe('true');
  });

  //IsItemClickEnabled is WinUI's gate on ItemClick, and it is off by default
  it('raises ItemClick only once item clicks are enabled', async () => {
    rows()[0].click();
    await settle();
    expect(fixture.componentInstance.Clicked).toBe(-1);

    fixture.componentInstance.AreClicksEnabled = true;
    await settle();
    rows()[2].click();
    await settle();
    expect(fixture.componentInstance.Clicked).toBe(2);
  });
});
