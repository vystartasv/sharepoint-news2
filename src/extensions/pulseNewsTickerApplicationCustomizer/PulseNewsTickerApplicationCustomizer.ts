import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName
} from '@microsoft/sp-application-base';
import * as strings from 'PulseNewsTickerApplicationCustomizerStrings';
import { INewsArticle } from '../../models/INewsTypes';
import { loadNewsArticles } from '../../services/NewsDataService';
import { BreakingTickerBar } from './components/BreakingTickerBar';

const LOG_SOURCE: string = 'PulseNewsTickerApplicationCustomizer';

export interface IPulseNewsTickerApplicationCustomizerProperties {
  listTitle?: string;
  onlyWhenBreaking?: boolean;
  maxItems?: number;
}

export default class PulseNewsTickerApplicationCustomizer
  extends BaseApplicationCustomizer<IPulseNewsTickerApplicationCustomizerProperties> {
  private _topPlaceholder?: PlaceholderContent;
  private _root?: Root;
  private _breakingItems: INewsArticle[] = [];

  public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, `Initialized ${strings.Title}`);

    this.context.placeholderProvider.changedEvent.add(this, this._renderPlaceholder);
    this._loadBreakingNews().catch(() => undefined);

    return Promise.resolve();
  }

  private async _loadBreakingNews(): Promise<void> {
    try {
      const listTitle: string = this.properties.listTitle || 'PulseNews';
      const onlyWhenBreaking: boolean = this.properties.onlyWhenBreaking !== false;
      const result = await loadNewsArticles({
        spHttpClient: this.context.spHttpClient,
        currentWebUrl: this.context.pageContext.web.absoluteUrl,
        currentWebTitle: this.context.pageContext.web.title,
        backendMode: onlyWhenBreaking ? 'editorialList' : 'auto',
        editorialListTitle: listTitle,
        includeDemoFallback: false,
        maxItemsPerSource: this.properties.maxItems || 5
      });

      this._breakingItems = result.articles.filter((item) =>
        onlyWhenBreaking ? item.priority === 'breaking' : item.priority === 'breaking' || item.isPinned
      );
      this._renderPlaceholder();
    } catch (err) {
      Log.warn(LOG_SOURCE, `Ticker load skipped: ${err instanceof Error ? err.message : 'unknown'}`);
    }
  }

  private _getDismissKey(): string {
    const ids: string = this._breakingItems.map((i) => i.id).join(',');
    return `pulsenews:ticker:dismissed:${ids}`;
  }

  private _isDismissed(): boolean {
    try {
      return window.sessionStorage.getItem(this._getDismissKey()) === '1';
    } catch {
      return false;
    }
  }

  private _handleDismiss = (): void => {
    try {
      window.sessionStorage.setItem(this._getDismissKey(), '1');
    } catch {
      // Ignore storage errors
    }
    this._unmountPlaceholder();
  }

  private _renderPlaceholder = (): void => {
    if (this._breakingItems.length === 0 || this._isDismissed()) {
      this._unmountPlaceholder();
      return;
    }

    if (!this._topPlaceholder) {
      this._topPlaceholder = this.context.placeholderProvider.tryCreateContent(
        PlaceholderName.Top,
        { onDispose: this._onDisposePlaceholder }
      );
    }

    if (!this._topPlaceholder || !this._topPlaceholder.domElement) {
      return;
    }

    const element: React.ReactElement = React.createElement(BreakingTickerBar, {
      items: this._breakingItems,
      onDismiss: this._handleDismiss
    });

    this._root = this._root || createRoot(this._topPlaceholder.domElement);
    this._root.render(element);
  }

  private _unmountPlaceholder(): void {
    if (this._topPlaceholder && this._topPlaceholder.domElement) {
      this._root?.unmount();
      this._root = undefined;
    }
  }

  private _onDisposePlaceholder = (): void => {
    this._unmountPlaceholder();
    this._topPlaceholder = undefined;
  }

  public onDispose(): void {
    this.context.placeholderProvider.changedEvent.remove(this, this._renderPlaceholder);
    this._unmountPlaceholder();
  }
}
