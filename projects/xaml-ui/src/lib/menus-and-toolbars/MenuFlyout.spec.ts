import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from '../basic-input/Button';
import { MenuFlyoutComponent } from './MenuFlyout';
import { MenuFlyoutItemComponent } from './MenuFlyoutItem';
import { ToggleMenuFlyoutItemComponent } from './ToggleMenuFlyoutItem';

@Component({
  imports: [ButtonComponent, MenuFlyoutComponent, MenuFlyoutItemComponent, ToggleMenuFlyoutItemComponent],
  template: `<Button class="menu-button">Menu
      <MenuFlyout #menu>
        <MenuFlyoutItem Text="Save" (Click)="Chosen = 'Save'" />
        <MenuFlyoutItem Text="Restore" [IsEnabled]="false" (Click)="Chosen = 'Restore'" />
        <ToggleMenuFlyoutItem Text="Grid" [(IsChecked)]="Grid" />
      </MenuFlyout>
    </Button>`
})
class Host {
  Chosen = '';
  Grid = false;
  @ViewChild('menu') Menu!: MenuFlyoutComponent;
}

const wait = (ms: number) => new Promise(p => setTimeout(p, ms));

describe('MenuFlyout', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
  });

  afterEach(async () => {
    fixture.componentInstance.Menu.Hide();
    await wait(300);
  });

  async function openMenu() {
    fixture.componentInstance.Menu.Show();
    fixture.detectChanges();
    await wait(50);
    fixture.detectChanges();
    return document.querySelector('FlyoutPresenter.visible') as HTMLElement;
  }

  function items() {
    return Array.from(document.querySelectorAll<HTMLElement>('FlyoutPresenter.visible MenuFlyoutItem, FlyoutPresenter.visible ToggleMenuFlyoutItem'));
  }

  function key(target: Element, name: string) {
    target.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
    fixture.detectChanges();
  }

  it('is a menu of items, and takes the focus when it opens', async () => {
    let presenter = await openMenu();

    expect(presenter.getAttribute('role')).toBe('menu');
    expect(items().map(p => p.getAttribute('role'))).toEqual(['menuitem', 'menuitem', 'menuitemcheckbox']);
    expect(items()[1].getAttribute('aria-disabled')).toBe('true');
    expect(document.activeElement).toBe(presenter);
  });

  it('moves between the items it can choose, wrapping around', async () => {
    let presenter = await openMenu();

    //Restore is disabled, so the keys pass it by
    key(presenter, 'ArrowDown');
    expect(document.activeElement).toBe(items()[0]);

    key(items()[0], 'ArrowDown');
    expect(document.activeElement).toBe(items()[2]);

    key(items()[2], 'ArrowDown');
    expect(document.activeElement).toBe(items()[0]);

    key(items()[0], 'ArrowUp');
    expect(document.activeElement).toBe(items()[2]);

    key(items()[2], 'Home');
    expect(document.activeElement).toBe(items()[0]);
  });

  it('chooses the focused item with Enter, and closes', async () => {
    let presenter = await openMenu();
    key(presenter, 'ArrowDown');
    key(items()[0], 'Enter');

    expect(fixture.componentInstance.Chosen).toBe('Save');
    expect(fixture.componentInstance.Menu.IsOpen).toBeFalse();
  });

  it('ticks a toggle item, which reports itself as checked', async () => {
    let presenter = await openMenu();
    let grid = items()[2];
    expect(grid.getAttribute('aria-checked')).toBe('false');

    grid.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Grid).toBeTrue();
    expect(fixture.componentInstance.Menu.IsOpen).toBeFalse();
  });

  it('stays open when a disabled item is clicked', async () => {
    await openMenu();

    items()[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.Chosen).toBe('');
    expect(fixture.componentInstance.Menu.IsOpen).toBeTrue();
  });

  it('gives no focus to a disabled item, so the keys carry on from the last one', async () => {
    let presenter = await openMenu();
    key(presenter, 'ArrowDown');
    expect(items()[0].getAttribute('tabindex')).toBe('-1');

    //Without a tabindex the browser cannot focus it, however it is clicked
    expect(items()[1].getAttribute('tabindex')).toBeNull();
    items()[1].focus();
    expect(document.activeElement).toBe(items()[0]);

    key(items()[0], 'ArrowDown');
    expect(document.activeElement).toBe(items()[2]);
  });

  it('closes on Esc and gives the focus back to its button', async () => {
    let button = fixture.nativeElement.querySelector('.menu-button') as HTMLElement;
    button.focus();
    let presenter = await openMenu();

    presenter.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(fixture.componentInstance.Menu.IsOpen).toBeFalse();
    expect(document.activeElement).toBe(button);
  });
});
