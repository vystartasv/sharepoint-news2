import { IReadonlyTheme } from '@microsoft/sp-component-base';

export interface IPulseStartJourneyProps {
  title: string;
  subtitle: string;
  siteUrl: string;
  isDarkTheme: boolean;
  themeVariant?: IReadonlyTheme;
}
