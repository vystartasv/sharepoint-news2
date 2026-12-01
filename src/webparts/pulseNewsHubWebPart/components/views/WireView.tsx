import * as React from 'react';
import { NewsCoverMedia } from '../NewsCoverMedia';
import { AlertSignalIcon, BookmarkIcon, PinIcon } from '../PulseIcons';
import { ArticleMetaLine, INewsViewProps } from './ArticleMetaLine';
import styles from '../PulseNewsHub.module.scss';

export const WireView: React.FC<INewsViewProps> = ({
  articles,
  bookmarkedIds,
  readIds,
  compactDensity,
  onOpenArticle,
  onToggleBookmark
}): React.ReactElement => (
  <div className={`${styles.wireList} ${compactDensity ? styles.wireCompact : ''}`} data-testid="view-wire">
    {articles.map((article) => {
      const isSaved: boolean = bookmarkedIds.has(article.id);
      return (
        <article key={article.id} className={styles.wireRow}>
          <div
            className={styles.wireRowTrigger}
            role="button"
            tabIndex={0}
            onClick={() => onOpenArticle(article)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenArticle(article);
              }
            }}
          >
            <div className={styles.wireThumbWrap}>
              <NewsCoverMedia
                article={article}
                aspect="compact"
                isBookmarked={isSaved}
                onToggleBookmark={onToggleBookmark}
                showBookmark={false}
                showBadges={false}
              />
            </div>

            <div className={styles.wireMain}>
              <div className={styles.cardTopMeta}>
                <span className={styles.categoryChip}>{article.category}</span>
                {article.priority === 'breaking' && (
                  <span className={styles.badgeBreakingInline}>
                    <AlertSignalIcon size={11} />
                    <span>Breaking</span>
                  </span>
                )}
                {article.priority === 'featured' && (
                  <span className={styles.badgeFeaturedInline}>Featured</span>
                )}
                {article.isPinned && (
                  <PinIcon size={12} className={styles.pinInlineIcon} />
                )}
                {article.siteTitle && <span className={styles.siteLabel}>{article.siteTitle}</span>}
              </div>

              <h3 className={styles.wireTitle}>{article.title}</h3>
              {!compactDensity && <p className={styles.wireSummary}>{article.summary}</p>}
              <ArticleMetaLine article={article} isRead={readIds.has(article.id)} />
            </div>
          </div>

          <button
            type="button"
            className={`${styles.wireBookmarkBtn} ${isSaved ? styles.railBookmarkActive : ''}`}
            onClick={(e) => onToggleBookmark(article.id, e)}
            aria-label={isSaved ? `Remove ${article.title} from saved` : `Save ${article.title}`}
            aria-pressed={isSaved}
          >
            <BookmarkIcon size={15} filled={isSaved} />
          </button>
        </article>
      );
    })}
  </div>
);
