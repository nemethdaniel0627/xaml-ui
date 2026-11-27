# RadioButton / RadioButtonGroup

> Source: [RadioButton.ts](../../../projects/xaml-ui/src/lib/basic-input/RadioButton.ts)

Mutually exclusive selection controls. RadioButton extends [Border](../layout/Border.md). RadioButtonGroup extends [StackPanel](../layout/StackPanel.md).

## RadioButtonGroup

Container that manages single-selection among its RadioButton children.

| Input | Type | Default | Description |
|---|---|---|---|
| `Value` | `any` | — | Currently selected value |

| Output | Type | Description |
|---|---|---|
| `ValueChange` | `EventEmitter<any>` | Emitted when selection changes |

Inherits [StackPanel](../layout/StackPanel.md) properties: `Orientation`, `Spacing`, etc.

## RadioButton

Individual radio option within a group.

| Input | Type | Default | Description |
|---|---|---|---|
| `Value` | `any` | — | The value this option represents |
| `Group` | `string` | `""` | Radio group name (for HTML grouping) |
| `IsEnabled` | `boolean` | `true` | Enabled state |
| `IsChecked` | `boolean` | `false` | Checked state |
| `AutomationProperties-Name` | `string` | | The accessible name of the button (WinUI's `AutomationProperties.Name`), for a button with no content to name it |

| Output | Type | Description |
|---|---|---|
| `IsCheckedChange` | `EventEmitter` | Emitted when checked state changes |

Inherits [Panel](../layout/Panel.md) and [FrameworkElement](../FrameworkElement.md) properties.

## Keyboard and Accessibility

Each RadioButton keeps its native `<input type="radio">` in the layout (transparent, at the start of the label) instead of hiding it, so the browser's radio behaviour applies: the radio role, the content as its name, **Tab** enters the group at the checked button, the **arrow keys** move to and check the next or previous button of the same group, and **Space** checks the focused one. Keyboard focus shows WinUI's focus visual around the control.

## Example

```html
<RadioButtonGroup [(Value)]="selectedMode" Spacing="6px">
  <RadioButton [Value]="'Option1'">Option 1</RadioButton>
  <RadioButton [Value]="'Option2'">Option 2</RadioButton>
  <RadioButton [Value]="'Option3'" [IsEnabled]="false">Option 3 (disabled)</RadioButton>
</RadioButtonGroup>
```
