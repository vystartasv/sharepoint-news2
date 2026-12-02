import * as React from 'react';
import {
  INewsArticle,
  INewsCategoryCount,
  IProvisionResult,
  NEWS_VIEW_OPTIONS,
  NewsAccentPreset,
  NewsPriorityFilter,
  NewsSortOrder,
  NewsSourceOrigin,
  NewsViewMode
} from '../../../models/INewsTypes';
import { loadNewsArticles } from '../../../services/NewsDataService';
import { provisionEditorialBackend } from '../../../services/NewsProvisioningService';
import { filterArticles, getCategoryCounts, sortArticles } from '../../../utils/newsHelpers';
import { EditorialSetupPanel } from './EditorialSetupPanel';
import { NewsReaderDrawer } from './NewsReaderDrawer';
import {
  AlertSignalIcon,
  BookmarkIcon,
  CloseIcon,
  DatabaseSetupIcon,
  RefreshIcon,
  SearchIcon,
  ViewModeIcon
} from './PulseIcons';
import { IPulseNewsHubProps } from './IPulseNewsHubProps';
import styles from './PulseNewsHub.module.scss';
import { BentoView } from './views/BentoView';
import { CardsView } from './views/CardsView';
import { CarouselView } from './views/CarouselView';
import { ChronicleView } from './views/ChronicleView';
import { FrontPageView } from './views/FrontPageView';
import { WireView } from './views/WireView';

const ACCENT_MAP: Record<Exclude<NewsAccentPreset, 'theme'>, { accent: string; soft: string }> = {
  slate: { accent: '#2f4858', soft: 'rgba(47, 72, 88, 0.12)' },
  ocean: { accent: '#0b6bcb', soft: 'rgba(11, 107, 203, 0.12)' },
  forest: { accent: '#1d6f42', soft: 'rgba(29, 111, 66, 0.12)' },
  terracotta: { accent: '#b84a27', soft: 'rgba(184, 74, 39, 0.12)' },
  microsoft: { accent: '#0078d4', soft: 'rgba(0, 120, 212, 0.12)' },
  apple: { accent: '#1d1d1f', soft: 'rgba(29, 29, 31, 0.1)' },
  google: { accent: '#4285f4', soft: 'rgba(66, 133, 244, 0.12)' }
};

function readStoredSet(key: string): Set<string> {
  try {
    const raw: string | null = window.localStorage.getItem(key);
    if (!raw) {
      return new Set<string>();
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return new Set<string>(parsed.filter((item): item is string => typeof item === 'string'));
    }
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return new Set<string>();
}

function writeStoredSet(key: string, value: ReadonlySet<string>): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(value)));
  } catch {
    // Ignore storage quota errors
  }
}

export const PulseNewsHub: React.FC<IPulseNewsHubProps> = (props): React.ReactElement => {
  const {
    title,
    subtitle,
    defaultView,
    allowViewSwitch,
    showSearch,
    showFilters,
    openInReaderDrawer,
    backendMode,
    editorialListTitle,
    additionalSiteUrls,
    includeRegularPages,
    includeDemoFallback,
    maxItems,
    columns,
    compactDensity,
    defaultSort,
    accentPreset,
    isDarkTheme,
    themeVariant,
    isLocalWorkbench,
    canManageLists,
    currentWebUrl,
    currentWebTitle,
    userLoginName,
    spHttpClient
  } = props;

  const storagePrefix: string = `pulsenews:${currentWebUrl}:${userLoginName || 'anon'}`;
  const bookmarkKey: string = `${storagePrefix}:bookmarks`;
  const readKey: string = `${storagePrefix}:read`;

  const [activeView, setActiveView] = React.useState<NewsViewMode>(defaultView);
  const [sortOrder, setSortOrder] = React.useState<NewsSortOrder>(defaultSort);
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [priorityFilter, setPriorityFilter] = React.useState<NewsPriorityFilter>('all');
  const [visibleLimit, setVisibleLimit] = React.useState<number>(maxItems);

  const [articles, setArticles] = React.useState<INewsArticle[]>([]);
  const [activeSources, setActiveSources] = React.useState<NewsSourceOrigin[]>([]);
  const [editorialListExists, setEditorialListExists] = React.useState<boolean>(false);
  const [warnings, setWarnings] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [loadError, setLoadError] = React.useState<string | undefined>(undefined);

  const [bookmarkedIds, setBookmarkedIds] = React.useState<Set<string>>(() =>
    readStoredSet(bookmarkKey)
  );
  const [readIds, setReadIds] = React.useState<Set<string>>(() =>
    readStoredSet(readKey)
  );
  const [drawerArticleId, setDrawerArticleId] = React.useState<string | undefined>(undefined);

  const [showSetup, setShowSetup] = React.useState<boolean>(false);
  const [isProvisioning, setIsProvisioning] = React.useState<boolean>(false);
  const [provisionResult, setProvisionResult] = React.useState<IProvisionResult | undefined>(undefined);
  const [provisionError, setProvisionError] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    setActiveView(defaultView);
  }, [defaultView]);

  React.useEffect(() => {
    setSortOrder(defaultSort);
  }, [defaultSort]);

  React.useEffect(() => {
    setVisibleLimit(maxItems);
  }, [maxItems]);

  const fetchData = React.useCallback(async (): Promise<void> => {
    setLoading(true);
    setLoadError(undefined);
    try {
      const result = await loadNewsArticles({
        spHttpClient,
        currentWebUrl,
        currentWebTitle,
        backendMode,
        editorialListTitle,
        additionalSiteUrls,
        includeRegularPages,
        includeDemoFallback,
        maxItemsPerSource: Math.max(maxItems, 24),
        isLocalWorkbench
      });
      setArticles(result.articles);
      setActiveSources(result.activeSources);
      setEditorialListExists(result.editorialListExists);
      setWarnings(result.warnings);
    } catch (err) {
      const msg: string = err instanceof Error ? err.message : 'Unable to load news items.';
      setLoadError(msg);
    } finally {
      setLoading(false);
    }
  }, [
    spHttpClient,
    currentWebUrl,
    currentWebTitle,
    backendMode,
    editorialListTitle,
    additionalSiteUrls,
    includeRegularPages,
    includeDemoFallback,
    maxItems,
    isLocalWorkbench
  ]);

  React.useEffect(() => {
    fetchData().catch(() => undefined);
  }, [fetchData]);

  const categoryCounts: INewsCategoryCount[] = React.useMemo(
    () => getCategoryCounts(articles),
    [articles]
  );

  const breakingCount: number = React.useMemo(
    () => articles.filter((a) => a.priority === 'breaking').length,
    [articles]
  );

  const filteredAndSorted: INewsArticle[] = React.useMemo(() => {
    const filtered = filterArticles(articles, {
      search: searchQuery,
      category: selectedCategory,
      priorityFilter,
      bookmarkedIds
    });
    return sortArticles(filtered, sortOrder);
  }, [articles, searchQuery, selectedCategory, priorityFilter, bookmarkedIds, sortOrder]);

  const displayedArticles: INewsArticle[] = React.useMemo(
    () => filteredAndSorted.slice(0, visibleLimit),
    [filteredAndSorted, visibleLimit]
  );

  const markAsRead = React.useCallback(
    (articleId: string): void => {
      setReadIds((prev) => {
        if (prev.has(articleId)) {
          return prev;
        }
        const next: Set<string> = new Set<string>(prev);
        next.add(articleId);
        writeStoredSet(readKey, next);
        return next;
      });
    },
    [readKey]
  );

  const handleToggleBookmark = React.useCallback(
    (articleId: string, event?: React.MouseEvent): void => {
      if (event) {
        event.stopPropagation();
      }
      setBookmarkedIds((prev) => {
        const next: Set<string> = new Set<string>(prev);
        if (next.has(articleId)) {
          next.delete(articleId);
        } else {
          next.add(articleId);
        }
        writeStoredSet(bookmarkKey, next);
        return next;
      });
    },
    [bookmarkKey]
  );

  const handleOpenArticle = React.useCallback(
    (article: INewsArticle): void => {
      markAsRead(article.id);
      if (openInReaderDrawer) {
        setDrawerArticleId(article.id);
      } else {
        window.open(article.url, '_blank', 'noopener,noreferrer');
      }
    },
    [markAsRead, openInReaderDrawer]
  );

  const drawerIndex: number = React.useMemo(() => {
    if (!drawerArticleId) {
      return -1;
    }
    return filteredAndSorted.findIndex((a) => a.id === drawerArticleId);
  }, [drawerArticleId, filteredAndSorted]);

  const drawerArticle: INewsArticle | undefined =
    drawerIndex >= 0 ? filteredAndSorted[drawerIndex] : undefined;

  const handleProvision = React.useCallback((): void => {
    setIsProvisioning(true);
    setProvisionError(undefined);
    setProvisionResult(undefined);
    const runProvision = async (): Promise<void> => {
      try {
        const res = await provisionEditorialBackend(spHttpClient, currentWebUrl, editorialListTitle);
        setProvisionResult(res);
        setEditorialListExists(true);
        await fetchData();
      } catch (err) {
        setProvisionError(err instanceof Error ? err.message : 'Provisioning failed.');
      } finally {
        setIsProvisioning(false);
      }
    };
    runProvision().catch(() => undefined);
  }, [spHttpClient, currentWebUrl, editorialListTitle, fetchData]);

  const themeVars: React.CSSProperties = React.useMemo(() => {
    const semantic = themeVariant?.semanticColors;
    const palette = themeVariant?.palette;
    const themeAccent: string = palette?.themePrimary || '#0b6bcb';
    const resolvedAccent: string =
      accentPreset === 'theme' ? themeAccent : ACCENT_MAP[accentPreset].accent;
    const resolvedSoft: string =
      accentPreset === 'theme'
        ? isDarkTheme
          ? 'rgba(130, 185, 255, 0.16)'
          : 'rgba(11, 107, 203, 0.1)'
        : ACCENT_MAP[accentPreset].soft;

    return {
      '--pn-bg': semantic?.bodyBackground || (isDarkTheme ? '#181a1f' : '#ffffff'),
      '--pn-surface': semantic?.cardStandoutBackground || (isDarkTheme ? '#21242b' : '#ffffff'),
      '--pn-surface-alt': isDarkTheme ? '#282c34' : '#f6f7f9',
      '--pn-ink': semantic?.bodyText || (isDarkTheme ? '#f3f4f6' : '#1b1d21'),
      '--pn-ink-muted': semantic?.bodySubtext || (isDarkTheme ? '#b4bac5' : '#565c67'),
      '--pn-border': semantic?.variantBorder || (isDarkTheme ? '#343944' : '#e1e4ea'),
      '--pn-accent': resolvedAccent,
      '--pn-accent-ink': '#ffffff',
      '--pn-accent-soft': resolvedSoft,
      '--pn-breaking': isDarkTheme ? '#f06478' : '#c4314b',
      '--pn-breaking-surface': isDarkTheme ? 'rgba(240, 100, 120, 0.16)' : 'rgba(196, 49, 75, 0.1)',
      '--pn-focus': resolvedAccent
    } as React.CSSProperties;
  }, [themeVariant, accentPreset, isDarkTheme]);

  const renderActiveView = (): React.ReactElement => {
    const viewProps = {
      articles: displayedArticles,
      bookmarkedIds,
      readIds,
      columns,
      compactDensity,
      onOpenArticle: handleOpenArticle,
      onToggleBookmark: handleToggleBookmark
    };

    switch (activeView) {
      case 'bento':
        return <BentoView {...viewProps} />;
      case 'cards':
        return <CardsView {...viewProps} />;
      case 'wire':
        return <WireView {...viewProps} />;
      case 'carousel':
        return <CarouselView {...viewProps} />;
      case 'chronicle':
        return <ChronicleView {...viewProps} />;
      case 'frontpage':
      default:
        return <FrontPageView {...viewProps} />;
    }
  };

  const isDemoOnly: boolean =
    activeSources.length === 1 && activeSources[0] === 'demo';
  const activeViewDescription: string | undefined =
    NEWS_VIEW_OPTIONS.find((option) => option.id === activeView)?.description;

  return (
    <section
      className={styles.pulseRoot}
      style={themeVars}
      aria-label={title || 'PulseNews Hub'}
      data-testid="pulsenews-root"
    >
      <header className={styles.masthead}>
        <div className={styles.mastheadLeft}>
          <div className={styles.titleRow}>
            <h2 className={styles.hubTitle}>{title || 'Newsroom Hub'}</h2>
            {isDemoOnly && (
              <span className={styles.previewBadge} title="Fictional sample stories; brand-inspired concept">
                Concept content
              </span>
            )}
          </div>
          {subtitle && <p className={styles.hubSubtitle}>{subtitle}</p>}
        </div>

        <div className={styles.mastheadRight}>
          {showSearch && (
            <div className={styles.searchWrap}>
              <SearchIcon size={14} className={styles.searchIcon} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headlines, authors, tags..."
                className={styles.searchInput}
                aria-label="Search news"
                data-testid="pulsenews-search"
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.searchClearBtn}
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <CloseIcon size={12} />
                </button>
              )}
            </div>
          )}

          <select
            className={styles.sortSelect}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as NewsSortOrder)}
            aria-label="Sort stories"
            data-testid="pulsenews-sort"
          >
            <option value="smart">Smart Priority</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title">Title (A–Z)</option>
          </select>

          {allowViewSwitch && (
            <div
              className={styles.viewSwitcher}
              role="tablist"
              aria-label="Layout views"
              data-testid="pulsenews-view-switcher"
            >
              {NEWS_VIEW_OPTIONS.map((opt) => {
                const isActive: boolean = activeView === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    title={`${opt.label}: ${opt.description}`}
                    className={`${styles.viewTab} ${isActive ? styles.viewTabActive : ''}`}
                    onClick={() => setActiveView(opt.id)}
                    data-testid={`pulsenews-view-${opt.id}`}
                  >
                    <ViewModeIcon mode={opt.id} size={14} />
                    <span className={styles.viewTabLabel}>{opt.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            className={styles.iconActionBtn}
            onClick={() => {
              fetchData().catch(() => undefined);
            }}
            aria-label="Refresh news"
            title="Refresh news"
          >
            <RefreshIcon size={15} />
          </button>

          {canManageLists && !isLocalWorkbench && (
            <button
              type="button"
              className={`${styles.iconActionBtn} ${showSetup ? styles.iconActionActive : ''}`}
              onClick={() => setShowSetup((prev) => !prev)}
              aria-label="Editorial backend setup"
              aria-expanded={showSetup}
              title="Editorial Backend & Content Type Setup"
              data-testid="pulsenews-setup-toggle"
            >
              <DatabaseSetupIcon size={15} />
            </button>
          )}
        </div>
      </header>

      {showSetup && (
        <EditorialSetupPanel
          listTitle={editorialListTitle}
          siteUrl={currentWebUrl}
          editorialListExists={editorialListExists}
          canManageLists={canManageLists}
          isProvisioning={isProvisioning}
          provisionResult={provisionResult}
          provisionError={provisionError}
          onProvision={handleProvision}
          onClose={() => setShowSetup(false)}
        />
      )}

      {showFilters && articles.length > 0 && (
        <div className={styles.filterStrip} role="region" aria-label="Filter stories">
          <div className={styles.filterChipsScroll}>
            <button
              type="button"
              className={`${styles.filterChip} ${selectedCategory === 'all' && priorityFilter === 'all' ? styles.filterChipActive : ''}`}
              onClick={() => {
                setSelectedCategory('all');
                setPriorityFilter('all');
              }}
            >
              <span>All</span>
              <span className={styles.chipCount}>{articles.length}</span>
            </button>

            {breakingCount > 0 && (
              <button
                type="button"
                className={`${styles.filterChip} ${styles.filterChipBreaking} ${priorityFilter === 'breaking' ? styles.filterChipActive : ''}`}
                onClick={() =>
                  setPriorityFilter((prev) => (prev === 'breaking' ? 'all' : 'breaking'))
                }
              >
                <AlertSignalIcon size={12} />
                <span>Breaking</span>
                <span className={styles.chipCount}>{breakingCount}</span>
              </button>
            )}

            <button
              type="button"
              className={`${styles.filterChip} ${priorityFilter === 'bookmarked' ? styles.filterChipActive : ''}`}
              onClick={() =>
                setPriorityFilter((prev) => (prev === 'bookmarked' ? 'all' : 'bookmarked'))
              }
            >
              <BookmarkIcon size={12} filled={priorityFilter === 'bookmarked'} />
              <span>Saved</span>
              <span className={styles.chipCount}>{bookmarkedIds.size}</span>
            </button>

            <span className={styles.filterDivider} aria-hidden="true" />

            {categoryCounts.map((cat) => {
              const isCatActive: boolean =
                selectedCategory.toLowerCase() === cat.name.toLowerCase();
              return (
                <button
                  key={cat.name}
                  type="button"
                  className={`${styles.filterChip} ${isCatActive ? styles.filterChipActive : ''}`}
                  onClick={() =>
                    setSelectedCategory((prev) =>
                      prev.toLowerCase() === cat.name.toLowerCase() ? 'all' : cat.name
                    )
                  }
                >
                  <span>{cat.name}</span>
                  <span className={styles.chipCount}>{cat.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {warnings.length > 0 && (
        <div className={styles.warningNote} role="status">
          {warnings[0]}
        </div>
      )}

      {loading ? (
        <div className={styles.skeletonGrid} aria-busy="true" aria-label="Loading news">
          <div className={styles.skeletonLead} />
          <div className={styles.skeletonRail}>
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLine} />
            <div className={styles.skeletonLine} />
          </div>
        </div>
      ) : loadError ? (
        <div className={styles.emptyState} role="alert">
          <p className={styles.emptyTitle}>Could not load stories</p>
          <p className={styles.emptyDesc}>{loadError}</p>
          <button
            type="button"
            className={styles.primaryCtaBtn}
            onClick={() => {
              fetchData().catch(() => undefined);
            }}
          >
            Retry
          </button>
        </div>
      ) : displayedArticles.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyTitle}>
            {articles.length === 0 ? 'No news published on this site yet' : 'No matching stories'}
          </p>
          <p className={styles.emptyDesc}>
            {articles.length === 0
              ? 'Publish a SharePoint news post in Site Pages or provision the PulseNews editorial list to get started.'
              : 'Try clearing your search query or switching topic filters.'}
          </p>
          <div className={styles.emptyActions}>
            {articles.length > 0 ? (
              <button
                type="button"
                className={styles.primaryCtaBtn}
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setPriorityFilter('all');
                }}
              >
                Reset filters
              </button>
            ) : (
              canManageLists && (
                <button
                  type="button"
                  className={styles.primaryCtaBtn}
                  onClick={() => setShowSetup(true)}
                >
                  Open Editorial Setup
                </button>
              )
            )}
          </div>
        </div>
      ) : (
        <>
          {activeViewDescription && (
            <p className={styles.viewContext} aria-live="polite" data-testid="pulsenews-view-context">
              {activeViewDescription}
            </p>
          )}
          {renderActiveView()}

          {filteredAndSorted.length > displayedArticles.length && (
            <div className={styles.loadMoreRow}>
              <button
                type="button"
                className={styles.pillActionBtn}
                onClick={() => setVisibleLimit((prev) => prev + maxItems)}
              >
                Show more ({filteredAndSorted.length - displayedArticles.length} remaining)
              </button>
            </div>
          )}
        </>
      )}

      <NewsReaderDrawer
        article={drawerArticle}
        hasPrev={drawerIndex > 0}
        hasNext={drawerIndex >= 0 && drawerIndex < filteredAndSorted.length - 1}
        isBookmarked={drawerArticle ? bookmarkedIds.has(drawerArticle.id) : false}
        onClose={() => setDrawerArticleId(undefined)}
        onPrev={() => {
          if (drawerIndex > 0) {
            const target: INewsArticle = filteredAndSorted[drawerIndex - 1];
            markAsRead(target.id);
            setDrawerArticleId(target.id);
          }
        }}
        onNext={() => {
          if (drawerIndex >= 0 && drawerIndex < filteredAndSorted.length - 1) {
            const target: INewsArticle = filteredAndSorted[drawerIndex + 1];
            markAsRead(target.id);
            setDrawerArticleId(target.id);
          }
        }}
        onToggleBookmark={(id) => handleToggleBookmark(id)}
      />
    </section>
  );
};

export default PulseNewsHub;
