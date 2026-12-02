import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import PulseEventsHub from './components/PulseEventsHub';
import { IPulseEventsHubProps } from './components/IPulseEventsHubProps';

export interface IPulseEventsHubWebPartProps {
  title: string;
  subtitle: string;
}

export default class PulseEventsHubWebPart extends BaseClientSideWebPart<IPulseEventsHubWebPartProps> {
  private _root?: Root;
  private _theme?: IReadonlyTheme;
  private _isDarkTheme: boolean = false;

  public render(): void {
    const element: React.ReactElement<IPulseEventsHubProps> = React.createElement(PulseEventsHub, {
      title: this.properties.title || 'Events for your team',
      subtitle: this.properties.subtitle || '',
      siteUrl: this.context.pageContext.web.absoluteUrl,
      isDarkTheme: this._isDarkTheme,
      themeVariant: this._theme
    });
    this._root = this._root || createRoot(this.domElement);
    this._root.render(element);
  }

  protected onThemeChanged(theme: IReadonlyTheme | undefined): void {
    this._theme = theme;
    this._isDarkTheme = Boolean(theme?.isInverted);
    this.render();
  }

  protected onDispose(): void {
    this._root?.unmount();
    this._root = undefined;
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [{
        header: { description: 'Set the heading shown above the event experience.' },
        groups: [{
          groupName: 'Heading',
          groupFields: [
            PropertyPaneTextField('title', { label: 'Title' }),
            PropertyPaneTextField('subtitle', { label: 'Subtitle', multiline: true })
          ]
        }]
      }]
    };
  }
}
