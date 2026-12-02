import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneDropdown,
  PropertyPaneSlider,
  PropertyPaneTextField,
  PropertyPaneToggle
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import { SPPermission } from '@microsoft/sp-page-context';

import * as strings from 'PulseNewsHubWebPartStrings';
import {
  NEWS_VIEW_OPTIONS,
  NewsAccentPreset,
  NewsBackendMode,
  NewsSortOrder,
  NewsViewMode
} from '../../models/INewsTypes';
import PulseNewsHub from './components/PulseNewsHub';
import { IPulseNewsHubProps } from './components/IPulseNewsHubProps';

export interface IPulseNewsHubWebPartProps {
  title: string;
  subtitle: string;
  defaultView: NewsViewMode;
  allowViewSwitch: boolean;
  showSearch: boolean;
  showFilters: boolean;
  openInReaderDrawer: boolean;
  backendMode: NewsBackendMode;
  editorialListTitle: string;
  additionalSiteUrls: string;
  includeRegularPages: boolean;
  includeDemoFallback: boolean;
  maxItems: number;
  columns: number;
  compactDensity: boolean;
  defaultSort: NewsSortOrder;
  accentPreset: NewsAccentPreset;
}

export default class PulseNewsHubWebPart extends BaseClientSideWebPart<IPulseNewsHubWebPartProps> {
  private _isDarkTheme: boolean = false;
  private _themeVariant?: IReadonlyTheme;
  private _root?: Root;

  public render(): void {
    const canManageLists: boolean = this.context.pageContext.web.permissions.hasPermission(
      SPPermission.manageLists
    );

    const element: React.ReactElement<IPulseNewsHubProps> = React.createElement(PulseNewsHub, {
      title: this.properties.title || 'PulseNews Hub',
      subtitle: this.properties.subtitle || '',
      defaultView: this.properties.defaultView || 'frontpage',
      allowViewSwitch: this.properties.allowViewSwitch !== false,
      showSearch: this.properties.showSearch !== false,
      showFilters: this.properties.showFilters !== false,
      openInReaderDrawer: this.properties.openInReaderDrawer !== false,
      backendMode: this.properties.backendMode || 'auto',
      editorialListTitle: this.properties.editorialListTitle || 'PulseNews',
      additionalSiteUrls: this.properties.additionalSiteUrls || '',
      includeRegularPages: Boolean(this.properties.includeRegularPages),
      includeDemoFallback: this.properties.includeDemoFallback !== false,
      maxItems: this.properties.maxItems || 12,
      columns: this.properties.columns || 3,
      compactDensity: Boolean(this.properties.compactDensity),
      defaultSort: this.properties.defaultSort || 'smart',
      accentPreset: this.properties.accentPreset || 'theme',
      isDarkTheme: this._isDarkTheme,
      themeVariant: this._themeVariant,
      isLocalWorkbench: this.context.isServedFromLocalhost && window.location.hostname === 'localhost',
      canManageLists,
      currentWebUrl: this.context.pageContext.web.absoluteUrl,
      currentWebTitle: this.context.pageContext.web.title,
      userLoginName: this.context.pageContext.user.loginName,
      spHttpClient: this.context.spHttpClient
    });

    this._root = this._root || createRoot(this.domElement);
    this._root.render(element);
  }

  protected onInit(): Promise<void> {
    return super.onInit();
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }

    this._themeVariant = currentTheme;
    this._isDarkTheme = Boolean(currentTheme.isInverted);
    const { semanticColors } = currentTheme;

    if (semanticColors) {
      if (semanticColors.bodyText) {
        this.domElement.style.setProperty('--bodyText', semanticColors.bodyText);
      } else {
        this.domElement.style.removeProperty('--bodyText');
      }
      if (semanticColors.link) {
        this.domElement.style.setProperty('--link', semanticColors.link);
      } else {
        this.domElement.style.removeProperty('--link');
      }
      if (semanticColors.linkHovered) {
        this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered);
      } else {
        this.domElement.style.removeProperty('--linkHovered');
      }
    }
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
      pages: [
        {
          header: {
            description: strings.DisplayPageDescription
          },
          groups: [
            {
              groupName: strings.HeadingGroupName,
              groupFields: [
                PropertyPaneTextField('title', {
                  label: strings.TitleFieldLabel
                }),
                PropertyPaneTextField('subtitle', {
                  label: strings.SubtitleFieldLabel,
                  multiline: true
                })
              ]
            },
            {
              groupName: strings.LayoutGroupName,
              groupFields: [
                PropertyPaneDropdown('defaultView', {
                  label: strings.DefaultViewLabel,
                  options: NEWS_VIEW_OPTIONS.map((v) => ({
                    key: v.id,
                    text: v.label
                  }))
                }),
                PropertyPaneToggle('allowViewSwitch', {
                  label: strings.AllowViewSwitchLabel
                }),
                PropertyPaneSlider('columns', {
                  label: strings.ColumnsLabel,
                  min: 2,
                  max: 4,
                  step: 1
                }),
                PropertyPaneSlider('maxItems', {
                  label: strings.MaxItemsLabel,
                  min: 4,
                  max: 36,
                  step: 2
                }),
                PropertyPaneToggle('compactDensity', {
                  label: strings.CompactDensityLabel
                })
              ]
            }
          ]
        },
        {
          header: {
            description: strings.BackendPageDescription
          },
          groups: [
            {
              groupName: strings.SourceGroupName,
              groupFields: [
                PropertyPaneDropdown('backendMode', {
                  label: strings.BackendModeLabel,
                  options: [
                    { key: 'auto', text: 'Auto (Site Pages + Editorial List)' },
                    { key: 'sitePages', text: 'Site Pages (Native News Only)' },
                    { key: 'editorialList', text: 'Editorial List Only' },
                    { key: 'demo', text: 'Demo Showcase Dataset' }
                  ]
                }),
                PropertyPaneTextField('editorialListTitle', {
                  label: strings.EditorialListTitleLabel
                }),
                PropertyPaneTextField('additionalSiteUrls', {
                  label: strings.AdditionalSiteUrlsLabel,
                  description: strings.AdditionalSiteUrlsDescription,
                  multiline: true
                }),
                PropertyPaneToggle('includeRegularPages', {
                  label: strings.IncludeRegularPagesLabel
                }),
                PropertyPaneToggle('includeDemoFallback', {
                  label: strings.IncludeDemoFallbackLabel
                })
              ]
            }
          ]
        },
        {
          header: {
            description: strings.ExperiencePageDescription
          },
          groups: [
            {
              groupName: strings.ControlsGroupName,
              groupFields: [
                PropertyPaneDropdown('defaultSort', {
                  label: strings.DefaultSortLabel,
                  options: [
                    { key: 'smart', text: 'Smart Priority (Breaking & Pinned First)' },
                    { key: 'newest', text: 'Newest First' },
                    { key: 'oldest', text: 'Oldest First' },
                    { key: 'title', text: 'Alphabetical (A-Z)' }
                  ]
                }),
                PropertyPaneDropdown('accentPreset', {
                  label: strings.AccentPresetLabel,
                  options: [
                    { key: 'theme', text: 'SharePoint Site Theme' },
                    { key: 'slate', text: 'Editorial Slate' },
                    { key: 'ocean', text: 'Ocean Blue' },
                    { key: 'forest', text: 'Forest Green' },
                    { key: 'terracotta', text: 'Warm Terracotta' },
                    { key: 'microsoft', text: 'Microsoft-inspired' },
                    { key: 'apple', text: 'Apple-inspired' },
                    { key: 'google', text: 'Google-inspired' }
                  ]
                }),
                PropertyPaneToggle('showSearch', {
                  label: strings.ShowSearchLabel
                }),
                PropertyPaneToggle('showFilters', {
                  label: strings.ShowFiltersLabel
                }),
                PropertyPaneToggle('openInReaderDrawer', {
                  label: strings.OpenInReaderDrawerLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
