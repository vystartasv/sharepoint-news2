import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import { IPropertyPaneConfiguration, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import PulseStartJourney from './components/PulseStartJourney';
import { IPulseStartJourneyProps } from './components/IPulseStartJourneyProps';

export interface IPulseStartJourneyWebPartProps {
  title: string;
  subtitle: string;
}

export default class PulseStartJourneyWebPart extends BaseClientSideWebPart<IPulseStartJourneyWebPartProps> {
  private _root?: Root;
  private _theme?: IReadonlyTheme;
  private _isDarkTheme: boolean = false;

  public render(): void {
    const element: React.ReactElement<IPulseStartJourneyProps> = React.createElement(PulseStartJourney, {
      title: this.properties.title || 'Your first 90 days',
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
        header: { description: 'Set the heading shown above the new hire journey.' },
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
