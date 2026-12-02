import * as React from 'react';
import { INewsArticle } from '../../../models/INewsTypes';
import {
  formatAbsoluteDate,
  formatRelativeDate,
  getAuthorInitials,
  getCategoryCoverSvgDataUri
} from '../../../utils/newsHelpers';
import {
  AlertSignalIcon,
  BookmarkIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  ExternalLinkIcon
} from './PulseIcons';
import styles from './PulseNewsHub.module.scss';

export interface INewsReaderDrawerProps {
  article?: INewsArticle;
  hasPrev: boolean;
  hasNext: boolean;
  isBookmarked: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleBookmark: (articleId: string) => void;
}

export const NewsReaderDrawer: React.FC<INewsReaderDrawerProps> = ({
  article,
  hasPrev,
  hasNext,
  isBookmarked,
  onClose,
  onPrev,
  onNext,
  onToggleBookmark
}): React.ReactElement => {
  const [copied, setCopied] = React.useState<boolean>(false);
  const [imgFailed, setImgFailed] = React.useState<boolean>(false);
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    setCopied(false);
    setImgFailed(false);
  }, [article?.id]);

  React.useEffect(() => {
    if (!article) {
      return undefined;
    }
    const previousActive = document.activeElement as HTMLElement | undefined;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && hasPrev) {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight' && hasNext) {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return (): void => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousActive && typeof previousActive.focus === 'function') {
        previousActive.focus();
      }
    };
  }, [article, hasPrev, hasNext, onClose, onPrev, onNext]);

  if (!article) {
    return <React.Fragment />;
  }

  const coverSrc: string =
    !imgFailed && article.coverImageUrl
      ? article.coverImageUrl
      : getCategoryCoverSvgDataUri(article.category, article.title, article.siteTitle);

  const handleCopyLink = (): void => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(article.url)
        .then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2200);
        })
        .catch(() => undefined);
    }
  };

  return (
    <div
      className={styles.drawerBackdrop}
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      data-testid="pulsenews-drawer"
    >
      <aside
        className={styles.drawerPanel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pulsenews-drawer-title"
      >
        <div className={styles.drawerTopBar}>
          <div className={styles.drawerNavGroup}>
            <button
              type="button"
              className={styles.iconActionBtn}
              disabled={!hasPrev}
              onClick={onPrev}
              aria-label="Previous story"
              title="Previous story (Left Arrow)"
            >
              <ChevronLeftIcon size={16} />
            </button>
            <button
              type="button"
              className={styles.iconActionBtn}
              disabled={!hasNext}
              onClick={onNext}
              aria-label="Next story"
              title="Next story (Right Arrow)"
            >
              <ChevronRightIcon size={16} />
            </button>
          </div>
          <div className={styles.drawerActionsGroup}>
            <button
              type="button"
              className={`${styles.pillActionBtn} ${isBookmarked ? styles.pillActionActive : ''}`}
              onClick={() => onToggleBookmark(article.id)}
              aria-pressed={isBookmarked}
            >
              <BookmarkIcon size={14} filled={isBookmarked} />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              className={styles.pillActionBtn}
              onClick={handleCopyLink}
            >
              {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              <span>{copied ? 'Copied' : 'Copy link'}</span>
            </button>
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.pillActionBtn}
            >
              <ExternalLinkIcon size={14} />
              <span>Open page</span>
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.iconActionBtn}
              onClick={onClose}
              aria-label="Close reader"
              title="Close (Esc)"
            >
              <CloseIcon size={17} />
            </button>
          </div>
        </div>

        <div className={styles.drawerScrollBody}>
          <div className={styles.drawerArticleMeasure}>
            <div className={styles.drawerMetaHeader}>
              <span className={styles.categoryChip}>{article.category}</span>
              {article.priority === 'breaking' && (
                <span className={styles.badgeBreakingInline}>
                  <AlertSignalIcon size={12} />
                  <span>Breaking</span>
                </span>
              )}
              {article.priority === 'featured' && (
                <span className={styles.badgeFeaturedInline}>Featured</span>
              )}
              {article.siteTitle && (
                <span className={styles.metaMuted}>{article.siteTitle}</span>
              )}
            </div>

            <h2 id="pulsenews-drawer-title" className={styles.drawerTitle}>
              {article.title}
            </h2>

            <div className={styles.drawerByline}>
              <div className={styles.authorAvatar}>
                <span>{getAuthorInitials(article.authorName)}</span>
              </div>
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>{article.authorName}</span>
                <span className={styles.authorSubline}>
                  <span>{formatAbsoluteDate(article.publishedDate)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatRelativeDate(article.publishedDate)}</span>
                  <span aria-hidden="true">·</span>
                  <span className={styles.inlineIconText}>
                    <ClockIcon size={12} />
                    <span>{article.readTimeMinutes} min read</span>
                  </span>
                </span>
              </div>
            </div>

            <div className={styles.drawerHeroFigure}>
              <img
                src={coverSrc}
                alt={article.title}
                onError={() => {
                  if (!imgFailed) {
                    setImgFailed(true);
                  }
                }}
              />
            </div>

            {article.summary && (
              <p className={styles.drawerLead}>{article.summary}</p>
            )}

            <div
              className={styles.drawerBodyHtml}
              dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
            />

            {article.tags.length > 0 && (
              <div className={styles.drawerTags}>
                {article.tags.map((tag) => (
                  <span key={tag} className={styles.tagPill}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className={styles.drawerFooterCta}>
              <a
                href={article.ctaUrl || article.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryCtaBtn}
              >
                <span>{article.ctaLabel || 'Read original SharePoint item'}</span>
                <ExternalLinkIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
