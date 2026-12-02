import { IReadonlyTheme } from '@microsoft/sp-component-base';

export interface IPulseEventsHubProps {
  title: string;
  subtitle: string;
  siteUrl: string;
  isDarkTheme: boolean;
  themeVariant?: IReadonlyTheme;
}
