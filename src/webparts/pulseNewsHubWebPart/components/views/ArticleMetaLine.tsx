import * as React from 'react';
import { INewsArticle } from '../../../../models/INewsTypes';
import { formatRelativeDate, getAuthorInitials } from '../../../../utils/newsHelpers';
import { ClockIcon } from '../PulseIcons';
import styles from '../PulseNewsHub.module.scss';

export interface INewsViewProps {
  articles: ReadonlyArray<INewsArticle>;
  bookmarkedIds: ReadonlySet<string>;
  readIds: ReadonlySet<string>;
  columns: number;
  compactDensity: boolean;
  onOpenArticle: (article: INewsArticle) => void;
  onToggleBookmark: (articleId: string, event: React.MouseEvent) => void;
}

export interface IArticleMetaLineProps {
  article: INewsArticle;
  isRead: boolean;
  showAuthorAvatar?: boolean;
}

export const ArticleMetaLine: React.FC<IArticleMetaLineProps> = ({
  article,
  isRead,
  showAuthorAvatar = true
}): React.ReactElement => (
  <div className={styles.metaRow}>
    {showAuthorAvatar && (
      <span className={styles.metaAvatar} aria-hidden="true">
        {getAuthorInitials(article.authorName)}
      </span>
    )}
    <span className={styles.metaAuthor}>{article.authorName}</span>
    <span className={styles.metaSep} aria-hidden="true">·</span>
    <span className={styles.metaDate}>{formatRelativeDate(article.publishedDate)}</span>
    <span className={styles.metaSep} aria-hidden="true">·</span>
    <span className={styles.metaReadTime}>
      <ClockIcon size={11} />
      <span>{article.readTimeMinutes}m</span>
    </span>
    {!isRead && <span className={styles.unreadDot} title="Unread" aria-label="Unread story" />}
  </div>
);
