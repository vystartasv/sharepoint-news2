import { SPHttpClient } from '@microsoft/sp-http';
import { IReadonlyTheme } from '@microsoft/sp-component-base';
import {
  NewsAccentPreset,
  NewsBackendMode,
  NewsSortOrder,
  NewsViewMode
} from '../../../models/INewsTypes';

export interface IPulseNewsHubProps {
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
  isDarkTheme: boolean;
  themeVariant?: IReadonlyTheme;
  isLocalWorkbench: boolean;
  canManageLists: boolean;
  currentWebUrl: string;
  currentWebTitle: string;
  userLoginName: string;
  spHttpClient: SPHttpClient;
}
