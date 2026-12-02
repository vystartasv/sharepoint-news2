import * as React from 'react';
import { IProvisionResult } from '../../../models/INewsTypes';
import { CheckIcon, CloseIcon, DatabaseSetupIcon, ExternalLinkIcon } from './PulseIcons';
import styles from './PulseNewsHub.module.scss';

export interface IEditorialSetupPanelProps {
  listTitle: string;
  siteUrl: string;
  editorialListExists: boolean;
  canManageLists: boolean;
  isProvisioning: boolean;
  provisionResult?: IProvisionResult;
  provisionError?: string;
  onProvision: () => void;
  onClose: () => void;
}

export const EditorialSetupPanel: React.FC<IEditorialSetupPanelProps> = ({
  listTitle,
  siteUrl,
  editorialListExists,
  canManageLists,
  isProvisioning,
  provisionResult,
  provisionError,
  onProvision,
  onClose
}): React.ReactElement => {
  const listUrl: string = `${siteUrl.replace(/\/+$/, '')}/Lists/${encodeURIComponent(listTitle || 'PulseNews')}`;
  const sitePagesUrl: string = `${siteUrl.replace(/\/+$/, '')}/SitePages`;

  return (
    <section className={styles.setupPanel} aria-label="Editorial backend setup">
      <div className={styles.setupHeader}>
        <div className={styles.setupTitleGroup}>
          <DatabaseSetupIcon size={18} />
          <div>
            <h3 className={styles.setupTitle}>Editorial Backend & Content Type</h3>
            <p className={styles.setupSubtitle}>
              PulseNews aggregates native <strong>Site Pages</strong> automatically and optionally pairs with the structured <strong>{listTitle || 'PulseNews'}</strong> list &amp; <strong>PulseNews Article</strong> content type.
            </p>
          </div>
        </div>
        <button
          type="button"
          className={styles.iconActionBtn}
          onClick={onClose}
          aria-label="Close setup panel"
        >
          <CloseIcon size={15} />
        </button>
      </div>

      <div className={styles.setupStatusRow}>
        <div className={styles.setupMetaPill}>
          <span className={styles.statusDotReady} />
          <span>Site Pages adapter: Active</span>
        </div>
        <div className={styles.setupMetaPill}>
          <span className={editorialListExists ? styles.statusDotReady : styles.statusDotPending} />
          <span>
            {listTitle || 'PulseNews'} list: {editorialListExists ? 'Provisioned' : 'Not yet created on this site'}
          </span>
        </div>
      </div>

      {provisionResult && (
        <>
          <div className={styles.setupSuccessBanner} role="status">
            <CheckIcon size={15} />
            <span>{provisionResult.message}</span>
          </div>
          {provisionResult.warnings.length > 0 && (
            <div className={styles.setupWarningBanner} role="status">
              <span>{provisionResult.warnings.join(' ')}</span>
            </div>
          )}
        </>
      )}

      {provisionError && (
        <div className={styles.setupErrorBanner} role="alert">
          <span>{provisionError}</span>
        </div>
      )}

      <div className={styles.setupActions}>
        {canManageLists && (
          <button
            type="button"
            className={styles.primaryCtaBtn}
            disabled={isProvisioning}
            onClick={onProvision}
            data-testid="pulsenews-provision-btn"
          >
            <DatabaseSetupIcon size={15} />
            <span>
              {isProvisioning
                ? 'Provisioning list & content type...'
                : editorialListExists
                  ? `Verify & Seed "${listTitle || 'PulseNews'}"`
                  : `Create "${listTitle || 'PulseNews'}" List & Content Type`}
            </span>
          </button>
        )}

        {editorialListExists && (
          <a
            href={listUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.pillActionBtn}
          >
            <span>Open {listTitle || 'PulseNews'} List</span>
            <ExternalLinkIcon size={13} />
          </a>
        )}

        <a
          href={sitePagesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.pillActionBtn}
        >
          <span>Open Site Pages</span>
          <ExternalLinkIcon size={13} />
        </a>
      </div>
    </section>
  );
};
