import { Component, ViewContainerRef } from '@angular/core';
import {
  AppBarButtonComponent,
  BorderComponent,
  ButtonComponent,
  CheckBoxComponent,
  Color,
  FormatColor,
  ColorPickerComponent,
  ColorSpectrumComponent,
  ComboBoxComponent,
  CommandBarComponent,
  ContentDialog,
  ContentDialogButton,
  ContextFlyoutDirective,
  Dialog,
  DialogPresenter,
  DropDownButtonComponent,
  EllipseComponent,
  FlyoutComponent,
  FontIconComponent,
  GridModule,
  GridViewComponent,
  HyperlinkButtonComponent,
  ImageComponent,
  ItemFlyoutDirective,
  ListBoxComponent,
  ListViewComponent,
  MenuFlyoutComponent,
  MenuFlyoutItemComponent,
  NumberBoxComponent,
  OpenFilePicker,
  PersonPictureComponent,
  ProgressBarComponent,
  ProgressRingComponent, InfoBadgeComponent,
  RadioButtonComponent,
  RadioButtonGroupComponent,
  RadioToggleButtonComponent,
  RepeatButtonComponent,
  ScrollViewerComponent,
  SeparatorComponent,
  SliderComponent,
  SplitButtonComponent,
  StackPanelComponent,
  TextBlockComponent,
  TextBoxComponent,
  ToggleButtonComponent,
  ToggleSwitchComponent,
  ToggleMenuFlyoutItemComponent,
  XamlRootComponent,
  ToolTipServiceModule
} from '../../../xaml-ui/src/public-api';

@Component({
  template: `<ng-template #template>
    <DialogPresenter>
      <div Header>Title</div>
      <div>This is a text dialog.</div>
      <div Footer>Footer.</div>
    </DialogPresenter>
  </ng-template>`,
  imports: [DialogPresenter]
})
export class CustomDialog extends Dialog {
  constructor() {
    super();
    this.IsBackdropDismissEnabled = true;
  }
}

export class KeyValuePair {
  constructor(
    public Key: string,
    public Value: string) { }
}

@Component({
  selector: 'app-root',
  imports: [XamlRootComponent, StackPanelComponent, ButtonComponent, FlyoutComponent, ScrollViewerComponent, SliderComponent, TextBoxComponent, TextBlockComponent, ListBoxComponent, ListViewComponent, ComboBoxComponent, MenuFlyoutComponent, MenuFlyoutItemComponent, ContextFlyoutDirective, AppBarButtonComponent, CommandBarComponent, NumberBoxComponent, GridModule, RepeatButtonComponent, ColorPickerComponent, ColorSpectrumComponent, RadioButtonGroupComponent, FlyoutComponent, ContextFlyoutDirective, RadioToggleButtonComponent, ToggleButtonComponent, ToggleSwitchComponent, ToggleMenuFlyoutItemComponent, ItemFlyoutDirective, FontIconComponent, ProgressBarComponent, ProgressRingComponent, InfoBadgeComponent, GridViewComponent, PersonPictureComponent, EllipseComponent, CheckBoxComponent, RadioButtonComponent, HyperlinkButtonComponent, ImageComponent, BorderComponent, SeparatorComponent, DropDownButtonComponent, SplitButtonComponent, ToolTipServiceModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  title = 'xaml-sandbox';

  protected DemoColor: Color = 0x80ff8000;

  protected TestCollection = [
    new KeyValuePair('A', 'Aladár'),
    new KeyValuePair('B', 'Béla'),
    new KeyValuePair('C', 'Cecília')
  ];

  protected SplitState = 'Nothing clicked yet.';

  protected Who: string | null = 'B';
  protected WhoClick = 'nothing yet';

  protected Choice: boolean | null = false;
  protected Named = false;
  protected Switched = false;

  private readonly _rulesByCategory: { [id: string]: { Id: string, Label: string }[] } = {
    fires: [{ Id: 'no-fire', Label: 'No fire' }, { Id: 'observed', Label: 'Observed fire only' }],
    movement: [{ Id: 'no-entry', Label: 'No entry' }, { Id: 'escort', Label: 'Escorted only' }]
  };

  protected Categories = [{ Id: 'fires', Label: 'Fires' }, { Id: 'movement', Label: 'Movement' }];
  protected Category = 'fires';
  protected Rules = this._rulesByCategory['fires'];
  protected Rule: string | null = 'observed';

  constructor(private _viewContainerRef: ViewContainerRef) {

  }

  onValueChange(value: any) {
    console.log(value);
  }

  //The list and the value change together, as in a form whose choice narrows the next one
  onCategoryChange(id: string) {
    this.Category = id;
    this.Rules = this._rulesByCategory[id];
    this.Rule = this.Rules[0].Id;
  }

  onClick() {
    console.log('click');
  }

  onSplitClick() {
    this.SplitState = 'The proposal was approved.';
  }

  //The arrow gives the element to open a menu at, with or without a flyout inside the button
  onDropDownClick(arrow: HTMLElement) {
    let rect = arrow.getBoundingClientRect();
    this.SplitState = `The arrow was clicked, a menu would open at ${Math.round(rect.left)}, ${Math.round(rect.bottom)}.`;
  }

  onColorSelected(value: Color) {
    console.log(FormatColor(value));
  }

  async onDialogClick() {
    let dialog = Dialog.Create(ContentDialog, this._viewContainerRef);
    dialog.Title = "Something";
    dialog.Content = "Hello world!";
    dialog.PrimaryButtonText = "OK";
    dialog.SecondaryButtonText = "Cancel";
    dialog.DefaultButton = ContentDialogButton.Primary;

    let result = await dialog.ShowAsync();
    console.log(`Dialog result: ${result}`);
  }

  async onCustomDialogClick() {
    let dialog = Dialog.Create(CustomDialog, this._viewContainerRef);

    await dialog.ShowAsync();
  }

  async OnOpenJsonClick() {
    let openFilePicker = new OpenFilePicker();
    openFilePicker.SettingsIdentifier = "xaml-sandbox-json";
    openFilePicker.SuggestedStartLocation = "documents";
    openFilePicker.AllowMultiple = false;
    openFilePicker.FileTypeFilter = [
      {
        "description": "JSON files",
        "accept": { "application/json": ".json" }
      }
    ];
    const results = await openFilePicker.ShowAsync();
    if (results) {
      console.log(`File read: ${await results[0].text()}.`);
    }
    else {
      console.log('No file selected.');
    }
  }
}
