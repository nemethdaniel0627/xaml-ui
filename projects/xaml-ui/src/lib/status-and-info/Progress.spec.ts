import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgressBarComponent } from './ProgressBar';
import { ProgressRingComponent } from './ProgressRing';

@Component({
  imports: [ProgressBarComponent, ProgressRingComponent],
  template: `
    <ProgressBar [Value]="0.25" />
    <ProgressBar class="busy" [IsIndeterminate]="true" />
    <ProgressBar class="over" [Maximum]="100" [Value]="140" />
    <ProgressRing [Minimum]="0" [Maximum]="100" [Value]="40" />
    <ProgressRing class="tracked" Background="red" [Value]="0.5" />
    <ProgressRing class="busy" [IsIndeterminate]="true" />`
})
class Host { }

describe('Progress', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
  });

  function element(css: string) {
    return fixture.nativeElement.querySelector(css) as HTMLElement;
  }

  it('gives ProgressBar the progressbar role, its values and a track', () => {
    let bar = element('ProgressBar');

    expect(bar.getAttribute('role')).toBe('progressbar');
    expect(bar.getAttribute('aria-valuemin')).toBe('0');
    expect(bar.getAttribute('aria-valuemax')).toBe('1');
    expect(bar.getAttribute('aria-valuenow')).toBe('0.25');
    expect(bar.querySelector('.track')).not.toBeNull();
  });

  it('reports a running ProgressBar as busy, without values', () => {
    let busy = element('ProgressBar.busy');

    expect(busy.getAttribute('aria-busy')).toBe('true');
    expect(busy.getAttribute('aria-valuenow')).toBeNull();
  });

  it('keeps a value past the end within the range', () => {
    let over = element('ProgressBar.over');

    expect(over.getAttribute('aria-valuenow')).toBe('100');
    expect((over.querySelector('.indicator') as HTMLElement).style.width).toBe('100%');
  });

  it('gives ProgressRing the progressbar role, its values and no track of its own', () => {
    let ring = element('ProgressRing');

    expect(ring.getAttribute('role')).toBe('progressbar');
    expect(ring.getAttribute('aria-valuenow')).toBe('40');
    expect(ring.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');

    //WinUI draws the arc alone until a Background asks for a track
    expect(ring.querySelector('.progress-ring-track')).toBeNull();
  });

  it('gives ProgressRing a track ring in the Background it is given, but not while it spins', () => {
    let track = element('ProgressRing.tracked').querySelector('.progress-ring-track') as SVGElement;

    expect(track.style.stroke).toBe('red');
    expect(element('ProgressRing.busy').querySelector('.progress-ring-track')).toBeNull();
  });

  it('reports a spinning ProgressRing as busy, without values', () => {
    let busy = element('ProgressRing.busy');

    expect(busy.getAttribute('aria-busy')).toBe('true');
    expect(busy.getAttribute('aria-valuenow')).toBeNull();
  });
});
