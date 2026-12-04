import { IconButton } from '../../../components/IconButton';
import { Logo } from '../../../components/Logo';
import { QueryView } from '../../../components/QueryView';
import { TileGridSkeleton } from '../../../components/Skeleton';
import type { Query } from '../../../hooks/useQuery';
import { NotificationsPanel } from '../../../components/NotificationsPanel';
import { Tag } from '../../../components/Tag';
import { useNotifications } from '../../../hooks/useNotifications';
import { useUI } from '../../../hooks/useStore';
import { navigate } from '../../../services/router';
import { MENU_DEFAULTS, MENU_KEY, type MenuUI } from '../../../services/sharedUI';
import type { Database, Job, Role } from '../../../types/models';
import { countText } from '../../../utils/format';
import { FeedGrid, LoadMore, NoJobsState, NoSearchResults, SearchPill, SearchScope } from './FeedParts';
import { feedNarrowed, setFeed, SORTS, type ActiveFilter, type FeedUI, type SearchMatches } from './feedUI';
import type { Paging } from '../../../services/paging';

export interface FeedLayoutProps {
  db: Database;
  role: Role;
  ui: FeedUI;
  /** The jobs that pass the filters, in the chosen order. */
  ordered: Job[];
  /** What the search finds; `null` while nothing is typed. */
  found: SearchMatches | null;
  chips: ActiveFilter[];
  /** The mural's first load (skeleton, then the jobs or an error). */
  query: Query;
  /** The city the mural opens on (filters reset to it). */
  home: string;
  /** "Carregar mais" (X01). */
  paging: Paging & { more: () => void };
}

/** The mural below 770px: search pill, filter chips, sort control and the grid of tiles. */
export function MobileFeed({ db, role, ui, ordered, found, chips, query, home, paging }: FeedLayoutProps) {
  const activeCount = chips.length;

  // U49: the search finds only jobs; nothing found says so, with the search typed.
  const searchResults = found ? (
    <div className="flex flex-col gap-5">
      <SearchScope location={ui.location} allCities={ui.allCities} />
      {found.jobs.length ? (
        <div className="flex flex-col gap-3">
          <div className="text-xs font-bold tracking-[0.08em] uppercase text-concrete-500" role="status">
            {found.jobs.length === 1 && !paging.hasMore
              ? '1 vaga encontrada'
              : `${countText(found.jobs.length, paging.hasMore)} vagas encontradas`}
          </div>
          <FeedGrid db={db} role={role} jobs={found.jobs} />
          <LoadMore paging={paging} />
        </div>
      ) : (
        <NoSearchResults search={ui.search} location={ui.location} allCities={ui.allCities} />
      )}
    </div>
  ) : null;

  const browseResults = (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Tag
          label={activeCount ? `Filtros · ${activeCount}` : 'Filtros'}
          icon="sliders-horizontal"
          onClick={() => setFeed({ filtersOpen: true })}
        />
        {chips.map((c) => (
          <Tag key={c.label + c.icon} label={c.label} icon={c.icon} selected onRemove={c.remove} />
        ))}
      </div>
      <div className="flex bg-concrete-100 rounded-full p-1 gap-1">
        {SORTS.map((o) => (
          <button
            key={o.id}
            type="button"
            className={`relative tap-target flex-1 h-10 rounded-full text-sm font-bold transition-colors ${ui.sort === o.id ? 'bg-concrete-0 text-brand-600 shadow-card' : 'text-concrete-500'}`}
            onClick={() => setFeed({ sort: o.id })}
          >
            {o.label}
          </button>
        ))}
      </div>
      {ordered.length ? (
        <>
          <FeedGrid db={db} role={role} jobs={ordered} />
          <LoadMore paging={paging} />
        </>
      ) : (
        <NoJobsState location={ui.location} home={home} narrowed={feedNarrowed(ui, home)} />
      )}
    </div>
  );

  return (
    <div className="flex flex-col lg:hidden">
      <div className="sticky top-0 z-20 flex flex-col gap-2 px-4 pt-2 pb-3.5 bg-concrete-0 border-b border-concrete-200">
        <div className="flex items-center justify-between gap-2 min-h-12">
          <h1 className="inline-flex" aria-label="Valorjob">
            <Logo compact />
          </h1>
          <MobileNotifications />
        </div>
        <SearchPill id="feed-search" search={ui.search} compact />
      </div>
      <div className="px-4 pt-4 pb-6">
        <div className="mural-frame flex flex-col gap-5">
          {/* AUD-110: typing keeps the list on screen until the new one arrives (no skeleton flash). */}
          {searchResults && found?.jobs.length && query.status !== 'ready' ? (
            searchResults
          ) : (
            <QueryView query={query} skeleton={<TileGridSkeleton count={4} />}>
              {() => searchResults ?? browseResults}
            </QueryView>
          )}
        </div>
      </div>
    </div>
  );
}

// The header bell and its panel, which opens across the top of the screen.
function MobileNotifications() {
  const [menus, setMenus] = useUI<MenuUI>(MENU_KEY, MENU_DEFAULTS);
  const { list, unread, markAllRead, open } = useNotifications();
  return (
    <>
      <IconButton
        icon="bell"
        label="Notificações"
        onClick={() => setMenus({ notificationsOpen: !menus.notificationsOpen })}
        badge={unread > 0 ? unread : null}
      />
      {menus.notificationsOpen ? (
        <NotificationsPanel
          list={list}
          unread={unread}
          onMarkAllRead={markAllRead}
          onOpen={open}
          onSeeAll={() => {
            setMenus({ notificationsOpen: false });
            navigate('/notificacoes');
          }}
          onClose={() => setMenus({ notificationsOpen: false })}
          className="fixed left-3 right-3 top-[4.25rem] sm:left-auto sm:w-[24rem]"
        />
      ) : null}
    </>
  );
}
