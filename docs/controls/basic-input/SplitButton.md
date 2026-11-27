# SplitButton

> Source: [SplitButton.ts](../../../projects/xaml-ui/src/lib/basic-input/SplitButton.ts)

Button split into a main clickable area and a dropdown section. Extends [FrameworkElement](../FrameworkElement.md).

## Own Properties

| Input | Type | Default | Description |
|---|---|---|---|
| `IsEnabled` | `boolean` | `true` | Enabled state |
| `DropDownLabel` | `string` | `'More options'` | The accessible name of the arrow part |

| Output | Type | Description |
|---|---|---|
| `Click` | `EventEmitter` | Main button click |
| `DropDownClick` | `EventEmitter<Event>` | The arrow was clicked, with or without a flyout inside; the event's `currentTarget` is the arrow, to open a menu at |

## Behavior

- The arrow opens the `Flyout` or `MenuFlyout` placed inside the SplitButton, and raises `DropDownClick` either way, so an owner without one can open a menu of its own at the arrow.
- Both parts are their own tab stops ([Button](Button.md#keyboard-and-accessibility) and [DropDownButton](DropDownButton.md)), each with the button role and **Enter** / **Space**.

## Inherited Properties

From [FrameworkElement](../FrameworkElement.md): `Width`, `Height`, `Margin`, `Padding`, etc.

## Example

**A menu the owner opens itself** (no flyout inside):

```html
<SplitButton DropDownLabel="Choose another role" (Click)="approve()"
             (DropDownClick)="chooseRole($any($event.currentTarget))">Objective?</SplitButton>
```

```html
<SplitButton (Click)="onDefaultAction()" VerticalAlignment="Center">
  <FontIcon Glyph="&#xE710;" />
  <MenuFlyout>
    <MenuFlyoutItem Text="Action A" (Click)="onA()" />
    <MenuFlyoutItem Text="Action B" (Click)="onB()" />
  </MenuFlyout>
</SplitButton>
```
