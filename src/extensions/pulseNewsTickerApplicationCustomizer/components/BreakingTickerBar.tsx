import * as React from 'react';
import { INewsArticle } from '../../../models/INewsTypes';
import { formatRelativeDate } from '../../../utils/newsHelpers';
import {
  AlertSignalIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExternalLinkIcon
} from '../../../webparts/pulseNewsHubWebPart/components/PulseIcons';
import styles from './BreakingTickerBar.module.scss';

export interface IBreakingTickerBarProps {
  items: ReadonlyArray<INewsArticle>;
  onDismiss: () => void;
}

export const BreakingTickerBar: React.FC<IBreakingTickerBarProps> = ({
  items,
  onDismiss
}): React.ReactElement => {
  const [index, setIndex] = React.useState<number>(0);

  if (items.length === 0) {
    return <React.Fragment />;
  }

  const safeIndex: number = index >= items.length ? 0 : index;
  const active: INewsArticle = items[safeIndex];

  return (
    <div
      className={styles.tickerBar}
      role="region"
      aria-label="Breaking news announcements"
      data-testid="pulsenews-ticker"
    >
      <div className={styles.tickerInner}>
        <span className={styles.tickerBadge}>
          <AlertSignalIcon size={12} />
          <span>BREAKING</span>
        </span>

        <span className={styles.tickerCategory}>{active.category}</span>

        <a
          href={active.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.tickerHeadline}
        >
          <span>{active.title}</span>
          <ExternalLinkIcon size={12} className={styles.tickerExtIcon} />
        </a>

        <span className={styles.tickerTime}>{formatRelativeDate(active.publishedDate)}</span>

        {items.length > 1 && (
          <div className={styles.tickerNav}>
            <button
              type="button"
              className={styles.tickerBtn}
              onClick={() => setIndex((prev) => (prev <= 0 ? items.length - 1 : prev - 1))}
              aria-label="Previous breaking item"
            >
              <ChevronLeftIcon size={14} />
            </button>
            <span className={styles.tickerCounter}>
              {safeIndex + 1}/{items.length}
            </span>
            <button
              type="button"
              className={styles.tickerBtn}
              onClick={() => setIndex((prev) => (prev >= items.length - 1 ? 0 : prev + 1))}
              aria-label="Next breaking item"
            >
              <ChevronRightIcon size={14} />
            </button>
          </div>
        )}

        <button
          type="button"
          className={styles.tickerBtn}
          onClick={onDismiss}
          aria-label="Dismiss breaking news bar"
          title="Dismiss for this session"
        >
          <CloseIcon size={14} />
        </button>
      </div>
    </div>
  );
};
