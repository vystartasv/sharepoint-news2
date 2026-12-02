import * as React from 'react';
import { INewsArticle } from '../../../models/INewsTypes';
import { getCategoryCoverSvgDataUri } from '../../../utils/newsHelpers';
import { AlertSignalIcon, BookmarkIcon, PinIcon } from './PulseIcons';
import styles from './PulseNewsHub.module.scss';

export interface INewsCoverMediaProps {
  article: INewsArticle;
  aspect?: 'hero' | 'card' | 'compact' | 'bento';
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string, event: React.MouseEvent) => void;
  showBookmark?: boolean;
  showBadges?: boolean;
}

export const NewsCoverMedia: React.FC<INewsCoverMediaProps> = ({
  article,
  aspect = 'card',
  isBookmarked,
  onToggleBookmark,
  showBookmark = true,
  showBadges = true
}): React.ReactElement => {
  const [imgFailed, setImgFailed] = React.useState<boolean>(false);

  const fallbackSrc: string = React.useMemo(
    () => getCategoryCoverSvgDataUri(article.category, article.title, article.siteTitle),
    [article.category, article.title, article.siteTitle]
  );

  const src: string = !imgFailed && article.coverImageUrl ? article.coverImageUrl : fallbackSrc;

  const aspectClass: string =
    aspect === 'hero'
      ? styles.mediaHero
      : aspect === 'bento'
        ? styles.mediaBento
        : aspect === 'compact'
          ? styles.mediaCompact
          : styles.mediaCard;

  return (
    <div className={`${styles.mediaFrame} ${aspectClass}`}>
      <img
        src={src}
        alt={article.title}
        className={styles.mediaImg}
        loading="lazy"
        onError={() => {
          if (!imgFailed) {
            setImgFailed(true);
          }
        }}
      />
      {showBadges && (article.priority !== 'standard' || article.isPinned) && (
        <div className={styles.mediaBadges}>
          {article.priority === 'breaking' && (
            <span className={styles.badgeBreaking}>
              <AlertSignalIcon size={11} />
              <span>Breaking</span>
            </span>
          )}
          {article.priority === 'featured' && (
            <span className={styles.badgeFeatured}>Featured</span>
          )}
          {article.isPinned && (
            <span className={styles.badgePinned} title="Pinned story">
              <PinIcon size={11} />
            </span>
          )}
        </div>
      )}
      {showBookmark && (
        <button
          type="button"
          className={`${styles.bookmarkBtn} ${isBookmarked ? styles.bookmarkBtnActive : ''}`}
          aria-label={isBookmarked ? `Remove ${article.title} from saved stories` : `Save ${article.title}`}
          aria-pressed={isBookmarked}
          onClick={(e) => onToggleBookmark(article.id, e)}
          title={isBookmarked ? 'Saved' : 'Save story'}
        >
          <BookmarkIcon size={14} filled={isBookmarked} />
        </button>
      )}
    </div>
  );
};
