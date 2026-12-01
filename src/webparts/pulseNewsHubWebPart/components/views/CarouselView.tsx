import * as React from 'react';
import { INewsArticle } from '../../../../models/INewsTypes';
import { NewsCoverMedia } from '../NewsCoverMedia';
import { ChevronLeftIcon, ChevronRightIcon } from '../PulseIcons';
import { ArticleMetaLine, INewsViewProps } from './ArticleMetaLine';
import styles from '../PulseNewsHub.module.scss';

export const CarouselView: React.FC<INewsViewProps> = ({
  articles,
  bookmarkedIds,
  readIds,
  onOpenArticle,
  onToggleBookmark
}): React.ReactElement => {
  const [activeIndex, setActiveIndex] = React.useState<number>(0);
  const safeIndex: number = activeIndex >= articles.length ? 0 : activeIndex;
  const activeArticle: INewsArticle = articles[safeIndex];

  const goPrev = (): void => {
    setActiveIndex((prev) => (prev <= 0 ? articles.length - 1 : prev - 1));
  };

  const goNext = (): void => {
    setActiveIndex((prev) => (prev >= articles.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className={styles.carouselShell}
      data-testid="view-carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goPrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goNext();
        }
      }}
    >
      <div className={styles.carouselStage}>
        <article>
          <div
            className={styles.carouselSlideGrid}
            role="button"
            tabIndex={0}
            onClick={() => onOpenArticle(activeArticle)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenArticle(activeArticle);
              }
            }}
          >
            <NewsCoverMedia
              article={activeArticle}
              aspect="hero"
              isBookmarked={bookmarkedIds.has(activeArticle.id)}
              onToggleBookmark={onToggleBookmark}
            />
            <div className={styles.carouselSlideBody}>
              <div className={styles.cardTopMeta}>
                <span className={styles.categoryChip}>{activeArticle.category}</span>
                {activeArticle.siteTitle && (
                  <span className={styles.siteLabel}>{activeArticle.siteTitle}</span>
                )}
              </div>
              <h3 className={styles.carouselTitle}>{activeArticle.title}</h3>
              <p className={styles.carouselSummary}>{activeArticle.summary}</p>
              {activeArticle.tags.length > 0 && (
                <div className={styles.carouselTags}>
                  {activeArticle.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={styles.tagPill}>
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <div className={styles.carouselFooter}>
                <ArticleMetaLine article={activeArticle} isRead={readIds.has(activeArticle.id)} />
                <span className={styles.carouselReadCta}>Read story →</span>
              </div>
            </div>
          </div>
        </article>
      </div>

      {articles.length > 1 && (
        <div className={styles.carouselControls}>
          <div className={styles.carouselDots} role="tablist" aria-label="Story slides">
            {articles.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === safeIndex}
                aria-label={`Slide ${idx + 1}: ${item.title}`}
                className={`${styles.carouselDot} ${idx === safeIndex ? styles.carouselDotActive : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
          <div className={styles.carouselNavBtns}>
            <span className={styles.carouselCounter}>
              {safeIndex + 1} / {articles.length}
            </span>
            <button
              type="button"
              className={styles.iconActionBtn}
              onClick={goPrev}
              aria-label="Previous slide"
            >
              <ChevronLeftIcon size={16} />
            </button>
            <button
              type="button"
              className={styles.iconActionBtn}
              onClick={goNext}
              aria-label="Next slide"
            >
              <ChevronRightIcon size={16} />
            </button>
          </div>
        </div>
      )}

      {articles.length > 1 && (
        <div className={styles.carouselStrip}>
          {articles.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.carouselThumbTab} ${idx === safeIndex ? styles.carouselThumbTabActive : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className={styles.carouselThumbCat}>{item.category}</span>
              <span className={styles.carouselThumbTitle}>{item.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
