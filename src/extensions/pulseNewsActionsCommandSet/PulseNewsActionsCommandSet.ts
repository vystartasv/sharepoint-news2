import { Log } from '@microsoft/sp-core-library';
import {
  BaseListViewCommandSet,
  type Command,
  type IListViewCommandSetExecuteEventParameters,
  type ListViewStateChangedEventArgs
} from '@microsoft/sp-listview-extensibility';
import { Dialog } from '@microsoft/sp-dialog';
import { promoteSitePageToNews, updateEditorialPriority } from '../../services/NewsDataService';
import { estimateReadTimeMinutes } from '../../utils/newsHelpers';

export interface IPulseNewsActionsCommandSetProperties {
  listTitle?: string;
}

const LOG_SOURCE: string = 'PulseNewsActionsCommandSet';

export default class PulseNewsActionsCommandSet extends BaseListViewCommandSet<IPulseNewsActionsCommandSetProperties> {
  public onInit(): Promise<void> {
    Log.info(LOG_SOURCE, 'Initialized PulseNewsActionsCommandSet');
    this._syncCommandVisibility();
    this.context.listView.listViewStateChangedEvent.add(this, this._onListViewStateChanged);
    return Promise.resolve();
  }

  public onExecute(event: IListViewCommandSetExecuteEventParameters): void {
    const selectedRow = this.context.listView.selectedRows?.[0];
    if (!selectedRow) {
      return;
    }

    const itemId: number = Number(selectedRow.getValueByName('ID'));
    const title: string = String(selectedRow.getValueByName('Title') || 'Untitled');
    const currentListTitle: string = this.context.pageContext.list?.title || this.properties.listTitle || 'PulseNews';
    const siteUrl: string = this.context.pageContext.web.absoluteUrl;

    switch (event.itemId) {
      case 'PROMOTE_BREAKING': {
        const isSitePages: boolean = currentListTitle.toLowerCase() === 'site pages';
        const actionPromise: Promise<boolean> = isSitePages
          ? promoteSitePageToNews(this.context.spHttpClient, siteUrl, itemId)
          : updateEditorialPriority(
              this.context.spHttpClient,
              siteUrl,
              currentListTitle,
              itemId,
              'Breaking',
              true
            );

        actionPromise
          .then((ok) => {
            if (ok) {
              return Dialog.alert(
                isSitePages
                  ? `"${title}" was promoted to SharePoint News (PromotedState = 2). Refresh to see updates.`
                  : `"${title}" was promoted to Breaking & Pinned in ${currentListTitle}.`
              );
            }
            return Dialog.alert(`Unable to update "${title}". Check permissions and list columns.`);
          })
          .catch((err) => {
            Dialog.alert(err instanceof Error ? err.message : 'Operation failed.').catch(() => undefined);
          });
        break;
      }
      case 'PREVIEW_CARD': {
        const summary: string = String(selectedRow.getValueByName('PulseSummary') || selectedRow.getValueByName('Description') || '');
        const category: string = String(selectedRow.getValueByName('PulseCategory') || 'General');
        const priority: string = String(selectedRow.getValueByName('PulsePriority') || 'Standard');
        const readMins: number = estimateReadTimeMinutes(`${title} ${summary}`);
        const warnings: string[] = [];
        if (!summary) {
          warnings.push('Missing summary excerpt.');
        }
        const readiness: string = warnings.length > 0 ? `Note: ${warnings.join(' ')}` : 'Ready for all 6 PulseNews views.';

        Dialog.alert(
          `${title}\nCategory: ${category} | Priority: ${priority} | Est. read: ${readMins} min\n\n${summary || '(No summary provided)'}\n\n${readiness}`
        ).catch(() => undefined);
        break;
      }
      default:
        throw new Error(`Unknown command: ${event.itemId}`);
    }
  }

  private _syncCommandVisibility(): void {
    const hasSingleSelection: boolean = this.context.listView.selectedRows?.length === 1;
    const promoteCmd: Command | undefined = this.tryGetCommand('PROMOTE_BREAKING');
    const previewCmd: Command | undefined = this.tryGetCommand('PREVIEW_CARD');

    if (promoteCmd) {
      promoteCmd.visible = hasSingleSelection;
    }
    if (previewCmd) {
      previewCmd.visible = hasSingleSelection;
    }
  }

  private _onListViewStateChanged = (_args: ListViewStateChangedEventArgs): void => {
    this._syncCommandVisibility();
    this.raiseOnChange();
  }
}
