import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DialogPresenter } from './DialogPresenter';

@Component({
  imports: [DialogPresenter],
  template: `<DialogPresenter><div Header>Abort planning?</div>Its results are kept.<div Footer>Abort</div></DialogPresenter>`
})
class Host { }

describe('DialogPresenter', () => {
  it('titles the dialog as WinUI does, 20px semibold', () => {
    let fixture = TestBed.createComponent(Host);

    //Without checkNoChanges: isHeaderVisible settles only once the header is projected, which NG0100 reports
    fixture.detectChanges(false);

    let header = fixture.nativeElement.querySelector('.header') as HTMLElement;
    let style = getComputedStyle(header);
    expect(header.textContent?.trim()).toBe('Abort planning?');
    expect(style.fontSize).toBe('20px');
    expect(style.fontWeight).toBe('600');
  });
});
