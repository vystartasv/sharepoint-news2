import * as React from 'react';
import { INewsArticle } from '../../../../models/INewsTypes';
import { NewsCoverMedia } from '../NewsCoverMedia';
import { AlertSignalIcon, BookmarkIcon, PinIcon } from '../PulseIcons';
import { ArticleMetaLine, INewsViewProps } from './ArticleMetaLine';
import styles from '../PulseNewsHub.module.scss';

export const FrontPageView: React.FC<INewsViewProps> = ({
  articles,
  bookmarkedIds,
  readIds,
  onOpenArticle,
  onToggleBookmark
}): React.ReactElement => {
  const lead: INewsArticle = articles[0];
  const railItems: ReadonlyArray<INewsArticle> = articles.slice(1, 6);
  const belowFold: ReadonlyArray<INewsArticle> = articles.slice(6);

  return (
    <div className={styles.frontPageWrap} data-testid="view-frontpage">
      <div className={styles.frontPageSplit}>
        <article className={styles.frontLeadCard}>
          <div
            className={styles.clickableArea}
            role="button"
            tabIndex={0}
            onClick={() => onOpenArticle(lead)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenArticle(lead);
              }
            }}
          >
            <NewsCoverMedia
              article={lead}
              aspect="hero"
              isBookmarked={bookmarkedIds.has(lead.id)}
              onToggleBookmark={onToggleBookmark}
            />
            <div className={styles.frontLeadBody}>
              <div className={styles.cardTopMeta}>
                <span className={styles.categoryChip}>{lead.category}</span>
                {lead.siteTitle && <span className={styles.siteLabel}>{lead.siteTitle}</span>}
              </div>
              <h3 className={styles.frontLeadTitle}>{lead.title}</h3>
              <p className={styles.frontLeadSummary}>{lead.summary}</p>
              <ArticleMetaLine article={lead} isRead={readIds.has(lead.id)} />
            </div>
          </div>
        </article>

        {railItems.length > 0 && (
          <aside className={styles.frontRail} aria-label="Latest headlines">
            <div className={styles.frontRailHeader}>
              <span className={styles.frontRailHeading}>Latest Dispatch</span>
              <span className={styles.frontRailCount}>{railItems.length} stories</span>
            </div>
            <div className={styles.frontRailList}>
              {railItems.map((item, idx) => {
                const isSaved: boolean = bookmarkedIds.has(item.id);
                return (
                  <article key={item.id} className={styles.frontRailItem}>
                    <div
                      className={styles.frontRailTrigger}
                      role="button"
                      tabIndex={0}
                      onClick={() => onOpenArticle(item)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onOpenArticle(item);
                        }
                      }}
                    >
                      <span className={styles.frontRailIndex} aria-hidden="true">
                        {idx + 2 < 10 ? `0${idx + 2}` : `${idx + 2}`}
                      </span>
                      <div className={styles.frontRailContent}>
                        <div className={styles.cardTopMeta}>
                          <span className={styles.categoryText}>{item.category}</span>
                          {item.priority === 'breaking' && (
                            <span className={styles.badgeBreakingInline}>
                              <AlertSignalIcon size={10} />
                              <span>Breaking</span>
                            </span>
                          )}
                          {item.isPinned && item.priority !== 'breaking' && (
                            <PinIcon size={11} className={styles.pinInlineIcon} />
                          )}
                        </div>
                        <h4 className={styles.frontRailTitle}>{item.title}</h4>
                        <ArticleMetaLine
                          article={item}
                          isRead={readIds.has(item.id)}
                          showAuthorAvatar={false}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`${styles.railBookmarkBtn} ${isSaved ? styles.railBookmarkActive : ''}`}
                      onClick={(e) => onToggleBookmark(item.id, e)}
                      aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                      aria-pressed={isSaved}
                    >
                      <BookmarkIcon size={13} filled={isSaved} />
                    </button>
                  </article>
                );
              })}
            </div>
          </aside>
        )}
      </div>

      {belowFold.length > 0 && (
        <div className={styles.frontSecondaryStrip}>
          {belowFold.map((item) => (
            <article key={item.id} className={styles.standardCard}>
              <div
                className={styles.clickableArea}
                role="button"
                tabIndex={0}
                onClick={() => onOpenArticle(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenArticle(item);
                  }
                }}
              >
                <NewsCoverMedia
                  article={item}
                  aspect="card"
                  isBookmarked={bookmarkedIds.has(item.id)}
                  onToggleBookmark={onToggleBookmark}
                />
                <div className={styles.cardBody}>
                  <div className={styles.cardTopMeta}>
                    <span className={styles.categoryChip}>{item.category}</span>
                  </div>
                  <h4 className={styles.cardTitle}>{item.title}</h4>
                  <p className={styles.cardSummary}>{item.summary}</p>
                  <ArticleMetaLine article={item} isRead={readIds.has(item.id)} />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
