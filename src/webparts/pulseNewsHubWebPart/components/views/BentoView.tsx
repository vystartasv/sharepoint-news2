import * as React from 'react';
import { NewsCoverMedia } from '../NewsCoverMedia';
import { ArticleMetaLine, INewsViewProps } from './ArticleMetaLine';
import styles from '../PulseNewsHub.module.scss';

export const BentoView: React.FC<INewsViewProps> = ({
  articles,
  bookmarkedIds,
  readIds,
  onOpenArticle,
  onToggleBookmark
}): React.ReactElement => (
  <div className={styles.bentoGrid} data-testid="view-bento">
    {articles.map((article, index) => {
      const isSpotlight: boolean = index === 0;
      const isWide: boolean = index === 3 && articles.length >= 5;
      const tileClass: string = isSpotlight
        ? styles.bentoSpotlight
        : isWide
          ? styles.bentoWide
          : styles.bentoTile;

      return (
        <article key={article.id} className={`${styles.bentoCard} ${tileClass}`}>
          <div
            className={styles.bentoTrigger}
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
            <NewsCoverMedia
              article={article}
              aspect={isSpotlight ? 'bento' : 'compact'}
              isBookmarked={bookmarkedIds.has(article.id)}
              onToggleBookmark={onToggleBookmark}
            />
            <div className={styles.bentoBody}>
              <div className={styles.cardTopMeta}>
                <span className={styles.categoryChip}>{article.category}</span>
                {article.siteTitle && <span className={styles.siteLabel}>{article.siteTitle}</span>}
              </div>
              <h3 className={isSpotlight ? styles.bentoSpotlightTitle : styles.cardTitle}>
                {article.title}
              </h3>
              {(isSpotlight || isWide) && (
                <p className={styles.cardSummary}>{article.summary}</p>
              )}
              <ArticleMetaLine article={article} isRead={readIds.has(article.id)} />
            </div>
          </div>
        </article>
      );
    })}
  </div>
);
