import * as React from 'react';
import { NewsCoverMedia } from '../NewsCoverMedia';
import { ArticleMetaLine, INewsViewProps } from './ArticleMetaLine';
import styles from '../PulseNewsHub.module.scss';

export const CardsView: React.FC<INewsViewProps> = ({
  articles,
  bookmarkedIds,
  readIds,
  columns,
  compactDensity,
  onOpenArticle,
  onToggleBookmark
}): React.ReactElement => {
  const colClass: string =
    columns <= 2 ? styles.cardsCols2 : columns >= 4 ? styles.cardsCols4 : styles.cardsCols3;

  return (
    <div
      className={`${styles.cardsGrid} ${colClass} ${compactDensity ? styles.cardsCompact : ''}`}
      data-testid="view-cards"
    >
      {articles.map((article) => (
        <article key={article.id} className={styles.standardCard}>
          <div
            className={styles.clickableArea}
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
              aspect="card"
              isBookmarked={bookmarkedIds.has(article.id)}
              onToggleBookmark={onToggleBookmark}
            />
            <div className={styles.cardBody}>
              <div className={styles.cardTopMeta}>
                <span className={styles.categoryChip}>{article.category}</span>
                {article.siteTitle && <span className={styles.siteLabel}>{article.siteTitle}</span>}
              </div>
              <h3 className={styles.cardTitle}>{article.title}</h3>
              {!compactDensity && <p className={styles.cardSummary}>{article.summary}</p>}
              <ArticleMetaLine article={article} isRead={readIds.has(article.id)} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
