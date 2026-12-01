# InfoBadge

> Source: [InfoBadge.ts](../../../projects/xaml-ui/src/lib/status-and-info/InfoBadge.ts)

A small badge for notifications or status, as WinUI's `InfoBadge`: a number when `Value` is 0 or more, else a glyph when there is an `Icon`, else a dot. Extends [FrameworkElement](../FrameworkElement.md).

## Own Properties

| Input | Type | Default | Description |
|---|---|---|---|
| `Value` | `number` | `-1` | The number to show; below 0 shows none |
| `Icon` | `string` | — | A Segoe Fluent Icons glyph to show when there is no value (WinUI's `IconSource`) |
| `aria-label` | `string` | — | A name for assistive technology; without one the badge is read as its number, or not at all |

| Member | Type | Description |
|---|---|---|
| `Kind` | `'Value' \| 'Icon' \| 'Dot'` | What the badge shows, from `Value` and `Icon` (and the icon a style class brings) |

`HorizontalAlignment` and `VerticalAlignment` default to `Left` and `Center` here, not `Stretch`, so a badge keeps its size in the cell it sits in.

## Style Classes

The colour comes from WinUI's style classes, by their WinUI names. Each status has a value, an icon and a dot style in the same colour: `Attention`, `Informational`, `Success`, `Caution` and `Critical`, as in `CriticalValueInfoBadgeStyle`, `SuccessDotInfoBadgeStyle`. Without one the badge is filled with the accent colour.

The five `*IconInfoBadgeStyle` classes also bring their own glyph, so a badge with one needs no `Icon` of its own.

| Class prefix | Colour |
|---|---|
| `Attention…` | `--SystemFillColorAttention` |
| `Informational…` | `--SystemFillColorSolidNeutral` |
| `Success…` | `--SystemFillColorSuccess` |
| `Caution…` | `--SystemFillColorCaution` |
| `Critical…` | `--SystemFillColorCritical` |

## Accessibility

A badge is decoration until it is named: with an `aria-label` it takes the `img` role, so the label is read; without one it has neither, and the number in a value badge is read as the text it is. An icon badge's glyph is always `aria-hidden`.

## Examples

```html
<InfoBadge [Value]="unread" aria-label="unread messages" />
<InfoBadge class="CriticalValueInfoBadgeStyle" [Value]="errors" />
<InfoBadge class="SuccessDotInfoBadgeStyle" HorizontalAlignment="Right" VerticalAlignment="Top" />
<InfoBadge class="CautionIconInfoBadgeStyle" />
```
