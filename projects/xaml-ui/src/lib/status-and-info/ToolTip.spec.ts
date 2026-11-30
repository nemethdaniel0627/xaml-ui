import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToolTipServiceModule } from './ToolTipService';

@Component({
  imports: [ToolTipServiceModule],
  template: `<span class="target" [ToolTipService-ToolTip]="Tip" ToolTipService-Placement="Bottom" tabindex="0">Target</span>`
})
class Host {
  Tip: string | undefined = 'First';
}

const wait = (ms: number) => new Promise(p => setTimeout(p, ms));

describe('ToolTipService', () => {
  let fixture: ComponentFixture<Host>;
  let target: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    target = fixture.nativeElement.querySelector('.target');
  });

  function pointer(type: string, pointerType: string, over?: Element) {
    target.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerType, relatedTarget: over ?? null } as PointerEventInit));
  }

  //Longer than the reveal delay
  async function hover(pointerType = 'mouse') {
    pointer('pointerover', pointerType);
    await wait(500);
    fixture.detectChanges();
  }

  function toolTip() {
    return document.querySelector('ToolTip');
  }

  it('shows the tip a moment after a mouse hovers the element', async () => {
    expect(toolTip()).toBeNull();

    await hover();

    expect(toolTip()?.textContent).toContain('First');
  });

  it('shows the content it is given while the tip is open, and closes when it is cleared', async () => {
    await hover();

    fixture.componentInstance.Tip = 'Second';
    fixture.detectChanges();
    expect(toolTip()?.textContent).toContain('Second');

    fixture.componentInstance.Tip = undefined;
    fixture.detectChanges();
    await wait(250);

    expect(toolTip()).toBeNull();
  });

  it('shows no tip for a finger, which has no hover to rest', async () => {
    await hover('touch');

    expect(toolTip()).toBeNull();
  });

  it('shows no tip for the focus a click gives, only for a keyboard one', async () => {
    target.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await wait(500);

    //The element is not :focus-visible, as it would be after a Tab
    expect(toolTip()).toBeNull();
  });

  it('keeps the tip away after a press until the pointer has left the element', async () => {
    await hover();
    pointer('pointerdown', 'mouse');
    await wait(250);
    expect(toolTip()).toBeNull();

    await hover();
    expect(toolTip()).toBeNull();

    pointer('pointerout', 'mouse');
    await hover();
    expect(toolTip()?.textContent).toContain('First');
  });

  afterEach(async () => {
    pointer('pointerout', 'mouse');
    await wait(250);
  });
});
