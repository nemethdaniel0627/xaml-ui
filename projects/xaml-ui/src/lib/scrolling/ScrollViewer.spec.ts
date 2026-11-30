import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ScrollViewerComponent, ScrollViewerViewChangedEventArgs } from './ScrollViewer';

@Component({
  imports: [ScrollViewerComponent],
  template: `<ScrollViewer Height="60px" (ViewChanged)="Events.push($event)"><div style="height: 400px"></div></ScrollViewer>`
})
class Host {
  Events: ScrollViewerViewChangedEventArgs[] = [];
}

const wait = (ms: number) => new Promise(p => setTimeout(p, ms));

describe('ScrollViewer', () => {
  let fixture: ComponentFixture<Host>;
  let content: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    content = fixture.nativeElement.querySelector('.content') as HTMLElement;
  });

  //The browser raises the scroll event itself, a moment after the offset is set
  async function scrollTo(top: number) {
    content.scrollTop = top;
    await wait(50);
    fixture.detectChanges();
  }

  function events() {
    return fixture.componentInstance.Events;
  }

  it('reports the offsets while the view moves', async () => {
    await scrollTo(120);

    expect(events()[0].VerticalOffset).toBe(120);
    expect(events()[0].IsIntermediate).toBeTrue();
  });

  it('reports once more when the view comes to rest', async () => {
    await scrollTo(120);
    content.dispatchEvent(new Event('scrollend'));
    fixture.detectChanges();

    let last = events()[events().length - 1];
    expect(last.IsIntermediate).toBeFalse();
    expect(last.VerticalOffset).toBe(120);
  });

  //A browser that raises scrollend and the viewer's own wait for the view to stand still must not both report it
  it('reports the rest once, however the browser raises it', async () => {
    await scrollTo(120);
    content.dispatchEvent(new Event('scrollend'));
    await wait(250);

    expect(events().filter(p => !p.IsIntermediate).length).toBe(1);
  });

  it('ignores an offset it has already reported, so a scroll under way is not stopped', async () => {
    let viewer = fixture.debugElement.query(By.directive(ScrollViewerComponent)).componentInstance as ScrollViewerComponent;
    await scrollTo(120);

    //The smooth scroll has moved on; the scroll bar hands back the offset it was given
    content.scrollTop = 200;
    viewer.VerticalOffset = 120;

    expect(content.scrollTop).toBe(200);
  });
});
