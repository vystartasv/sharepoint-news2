import * as React from 'react';
import { INewsArticle } from '../../../../models/INewsTypes';
import { formatAbsoluteDate, getTimeBucket, TimeBucket } from '../../../../utils/newsHelpers';
import { AlertSignalIcon, BookmarkIcon } from '../PulseIcons';
import { ArticleMetaLine, INewsViewProps } from './ArticleMetaLine';
import styles from '../PulseNewsHub.module.scss';

const BUCKET_ORDER: ReadonlyArray<TimeBucket> = ['Today', 'This Week', 'This Month', 'Earlier'];

export const ChronicleView: React.FC<INewsViewProps> = ({
  articles,
  bookmarkedIds,
  readIds,
  onOpenArticle,
  onToggleBookmark
}): React.ReactElement => {
  const grouped = React.useMemo(() => {
    const map: Map<TimeBucket, INewsArticle[]> = new Map<TimeBucket, INewsArticle[]>();
    for (const bucket of BUCKET_ORDER) {
      map.set(bucket, []);
    }
    for (const item of articles) {
      const bucket: TimeBucket = getTimeBucket(item.publishedDate);
      const list = map.get(bucket);
      if (list) {
        list.push(item);
      }
    }
    return BUCKET_ORDER
      .map((bucket) => ({ bucket, items: map.get(bucket) || [] }))
      .filter((entry) => entry.items.length > 0);
  }, [articles]);

  return (
    <div className={styles.chronicleWrap} data-testid="view-chronicle">
      {grouped.map((group) => (
        <section key={group.bucket} className={styles.chronicleSection}>
          <div className={styles.chronicleBucketHeader}>
            <span className={styles.chronicleBucketPill} data-testid="pulsenews-time-bucket">{group.bucket}</span>
            <span className={styles.chronicleBucketCount}>{group.items.length}</span>
          </div>
          <div className={styles.chronicleTrack}>
            {group.items.map((article) => {
              const isSaved: boolean = bookmarkedIds.has(article.id);
              return (
                <article key={article.id} className={styles.chronicleItem}>
                  <span
                    className={`${styles.chronicleNode} ${
                      article.priority === 'breaking' ? styles.chronicleNodeBreaking : ''
                    }`}
                    aria-hidden="true"
                  />
                  <div className={styles.chronicleCard}>
                    <div
                      className={styles.chronicleTrigger}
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
                      <div className={styles.cardTopMeta}>
                        <span className={styles.chronicleDateStamp}>
                          {formatAbsoluteDate(article.publishedDate)}
                        </span>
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
                      </div>
                      <h3 className={styles.chronicleTitle}>{article.title}</h3>
                      <p className={styles.chronicleSummary}>{article.summary}</p>
                      <ArticleMetaLine article={article} isRead={readIds.has(article.id)} />
                    </div>
                    <button
                      type="button"
                      className={`${styles.railBookmarkBtn} ${isSaved ? styles.railBookmarkActive : ''}`}
                      onClick={(e) => onToggleBookmark(article.id, e)}
                      aria-label={isSaved ? `Remove ${article.title} from saved` : `Save ${article.title}`}
                      aria-pressed={isSaved}
                    >
                      <BookmarkIcon size={14} filled={isSaved} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};
