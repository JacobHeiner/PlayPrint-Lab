import { distinctEdition, eligibleRelease } from '../domain/search.js';
import { IGDB_CATALOG_KEY, coverUrl, igdbId, mergeCatalogPreferences, mergeGameMetadata, needsGameMetadata, validTitle } from '../domain/game-metadata.js';

interface SearchResult {
  id: number;
  name: string;
  cover?: { image_id: string };
  first_release_date?: number;
  involved_companies?: { developer: boolean; company?: { name: string } }[];
  genres?: { name: string }[];
  themes?: { name: string }[];
  game_modes?: { name: string }[];
  player_perspectives?: { name: string }[];
  franchises?: { name: string }[];
  franchise?: { name: string };
  collections?: { name: string }[];
  collection?: { name: string };
  platforms?: { id?: number; name: string }[];
  summary?: string;
  releaseLabel?: string;
  game_type?: { type: string };
  category?: number;
  version_parent?: number;
  parent_game?: number;
  total_rating_count?: number;
}

import type { Game, GameMetadata } from '../domain/models.js';
import { readPref, writePref } from './preferences.js';

export let catalog: Game[];

export let demoGames: string[];

export let pp653Meta: Map<string, GameMetadata | undefined>;

let pp660Cache: Map<string, SearchResult[]>;

const metadataListeners = new Set<(game: Game) => void>();

export function onGameMetadata(listener: (game: Game) => void) {
  metadataListeners.add(listener);
}

export function pp660Restore() {
  if (!catalog) return;
  const stored = readPref<Game[]>(IGDB_CATALOG_KEY, []);
  if (!Array.isArray(stored)) return;
  for (const game of stored) {
    if (typeof game?.id !== 'string' || igdbId(game.id) === undefined) continue;
    const name = typeof game.name === 'string' && game.name ? game.name : game.id;
    pp660Register({ ...game, name, exactOnly: game.exactOnly || !eligibleRelease(game.meta?.label || '', name) });
  }
}

export function pp660Register(x: Game) {
  const old = catalog.find((y) => y.id === x.id);
  const previousName = old?.name;
  const previousMeta = old?.meta;
  const next = old && igdbId(x.id) !== undefined ? mergeGameMetadata(old, x) : x;
  if (old && JSON.stringify(old) === JSON.stringify(next)) return old;
  if (old) Object.assign(old, next);
  else catalog.push(next);
  if (previousName && previousName !== next.name && !catalog.some(g => g.name === previousName)) {
    const index = demoGames.indexOf(previousName);
    if (index >= 0) demoGames.splice(index, 1);
    if (pp653Meta.get(canonical(previousName)) === previousMeta) pp653Meta.delete(canonical(previousName));
  }
  if (!next.exactOnly && !demoGames.includes(next.name)) demoGames.push(next.name);
  pp653Meta.set(next.id, next.meta);
  const key = canonical(next.name);
  if (!pp653Meta.get(key) || pp653Meta.get(key) === previousMeta) pp653Meta.set(key, next.meta);
  const game = old || next;
  if (igdbId(game.id) !== undefined) for (const listener of metadataListeners) listener(game);
  return game;
}

export function pp660Save() {
  writePref(
    IGDB_CATALOG_KEY,
    JSON.parse(mergeCatalogPreferences(
      JSON.stringify(catalog.filter(x => igdbId(x.id) !== undefined)),
      JSON.stringify(readPref(IGDB_CATALOG_KEY, [])),
    )),
  );
}

export const canonical = (n: string) =>
  n
    .trim()
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/^the legend of zelda: /, '');

export function gameFor(n: string) {
  return catalog.find((x) => x.id === n) || (/^igdb:/i.test(n) ? undefined : catalog.find((x) => !x.exactOnly && canonical(x.name) === canonical(n)));
}

export function gameKey(x: Pick<Game, 'name'> & { gameId?: string }) {
  const game = x.gameId ? undefined : gameFor(x.name);
  return x.gameId || (game?.exactOnly ? undefined : game?.id) ||
    'custom:' + canonical(x.name);
}

export function loadGameCatalog() {
  catalog = [
    { id: 'game-mosslight', name: 'Mosslight' },
    { id: 'game-neon-drift', name: 'Neon Drift' },
    { id: 'game-starfell', name: 'Starfell Harbor' },
    { id: 'game-tiny-orbits', name: 'Tiny Orbits' },
  ];
  for (const item of readPref<Game[]>('playprint.customGames', [])) {
    if (item?.id && item?.name && !catalog.some((g) => g.id === item.id)) catalog.push(item);
  }
  demoGames = catalog.map((x) => x.name);
  pp653Meta = new Map();
  pp660Cache = new Map();
}

const pendingMatches = new Map<string, Promise<SearchResult[]>>();

export function fetchGameMatches(q: string, key: string, signal?: AbortSignal) {
  signal?.throwIfAborted();
  const cached = pp660Cache.get(key);
  if (cached) return Promise.resolve(cached);
  let request = pendingMatches.get(key);
  if (!request) {
    const needle = q.trim().toLowerCase();
    const rows = catalog.filter(game => game.name.toLowerCase().includes(needle)).map((game,index) => ({ id: 930000 + catalog.indexOf(game), name: game.name, cover: { image_id: 'labcover' }, releaseLabel: 'Main Game', first_release_date: 1700000000 + index, summary: 'Fictional PlayPrint Lab catalog entry.' }));
    request = Promise.resolve(rows).finally(() => pendingMatches.delete(key));
    pendingMatches.set(key, request);
  }
  return request.then(rows => {
    signal?.throwIfAborted();
    return rows;
  });
}

export function mapGameMatches(rows: SearchResult[]): Game[] {
  const games = rows
    .filter(x => Number.isSafeInteger(x?.id) && x.id > 0 && typeof x.name === 'string' &&
      !excludedRelease(x) && eligibleRelease(releaseLabel(x), x.name))
    .map(mapGame);
  const names = new Set();
  const unique = games.filter((x) => {
    const k = x.id;
    if (names.has(k)) return false;
    names.add(k);
    return true;
  });
  return unique;
}

function releaseLabel(row: SearchResult) {
  return row.game_type?.type || row.releaseLabel ||
    (row.category === 0 ? 'Main Game' : row.category === 8 ? 'Remake' : row.category === 9 ? 'Remaster' : '');
}

function excludedRelease(row: SearchResult) {
  if (distinctEdition(releaseLabel(row), row.name) && eligibleRelease(releaseLabel(row), row.name)) return false;
  return Boolean(row.version_parent || row.parent_game ||
    (typeof row.category === 'number' && ![0, 8, 9].includes(row.category)));
}

function mapGame(row: SearchResult): Game {
  const id = 'igdb:' + row.id;
  const cover = /^[a-zA-Z0-9]+$/.test(row.cover?.image_id || '')
    ? './assets/lab/game-cover.svg'
    : '';
  const date = new Date(Number(row.first_release_date) * 1000);
  const names = (items: { name?: string }[] | undefined) =>
    Array.isArray(items) ? items.map(item => item?.name).filter((name): name is string =>
      typeof name === 'string' && Boolean(name.trim())) : [];
  const developers = Array.isArray(row.involved_companies)
    ? row.involved_companies.filter(item => item?.developer === true).map(item => item.company || {})
    : [];
  return {
    id,
    name: validTitle(row.name, id) ? row.name : id,
    cover,
    meta: {
      image: cover,
      released: typeof row.first_release_date === 'number' && Number.isFinite(date.getTime())
        ? date.toISOString().slice(0, 10) : '',
      developers: names(developers),
      genres: names(row.genres),
      themes: names(row.themes),
      gameModes: names(row.game_modes),
      perspectives: names(row.player_perspectives),
      franchises: names([
        ...(Array.isArray(row.franchises) ? row.franchises : []),
        ...(Array.isArray(row.collections) ? row.collections : []),
        ...[row.franchise, row.collection].filter(item => item != null),
      ]),
      platforms: names(row.platforms),
      ...(Array.isArray(row.platforms) && row.platforms.some(platform => Number.isSafeInteger(platform?.id))
        ? { platformDetails: row.platforms.flatMap(platform => {
          if (typeof platform?.name !== 'string' || !platform.name.trim()) return [];
          return [Number.isSafeInteger(platform.id) ? { id: platform.id, name: platform.name } : { name: platform.name }];
        }) } : {}),
      ...(typeof row.total_rating_count === 'number' && Number.isSafeInteger(row.total_rating_count) &&
          row.total_rating_count >= 0 ? { igdbRatingCount: row.total_rating_count } : {}),
      summary: typeof row.summary === 'string' ? row.summary : '',
      label: typeof releaseLabel(row) === 'string' ? releaseLabel(row) : '',
      ...(excludedRelease(row) ? { excludedFromSearch: true } : {}),
    },
  };
}

const recoveryJobs = new Map<string, Promise<Game | undefined>>();
const queue: (() => void)[] = [];
let queueTimer: ReturnType<typeof setTimeout> | undefined;
let recoveryActive = 0;
let recoveryResumeAt = 0;
const retryAfter = new Map<string, number>();
const cooldownKey = 'playprint.igdbRecovery.v1';
const day = 24 * 60 * 60 * 1000;

function drainRecoveryQueue() {
  if (!queue.length || queueTimer !== undefined || recoveryActive >= 2) return;
  queueTimer = setTimeout(() => {
    queueTimer = undefined;
    if (Date.now() < recoveryResumeAt) {
      drainRecoveryQueue();
      return;
    }
    recoveryActive++;
    queue.shift()!();
    drainRecoveryQueue();
  }, Math.max(300, recoveryResumeAt - Date.now()));
}

export function queueRecovery<T>(load: () => Promise<T>) {
  return new Promise<T>((resolve, reject) => {
    queue.push(() => {
      load().then(resolve, reject).finally(() => {
        recoveryActive--;
        drainRecoveryQueue();
      });
    });
    drainRecoveryQueue();
  });
}

async function lookupExact(_numericId: number) {
  return undefined;
}

export function recoverGameMetadata(id: string, fallback = id, needPopularity = false): Promise<Game | undefined> {
  const numericId = igdbId(id);
  const game = gameFor(id);
  if (numericId === undefined || (game && !needsGameMetadata(game) &&
      (!needPopularity || game.meta?.igdbRatingCount !== undefined))) return Promise.resolve(game);
  const existing = recoveryJobs.get(id);
  if (existing) return existing;
  const cooldowns = readPref<Record<string, number>>(cooldownKey, {});
  if (Date.now() < Math.max(retryAfter.get(id) || 0, cooldowns[id] || 0)) return Promise.resolve(game);

  const job = (async () => {
    try {
      const recovered = await lookupExact(numericId);
      if (recovered) {
        const current = gameFor(id);
        const base = current
          ? { ...current, exactOnly: current.exactOnly || !validTitle(current.name, id) ||
              !eligibleRelease(current.meta?.label || '', current.name) }
          : { id, name: fallback, exactOnly: true };
        const merged = mergeGameMetadata(base, recovered);
        if (current ? JSON.stringify(current) !== JSON.stringify(merged) : validTitle(merged.name, id) ||
          coverUrl(merged.cover) || Object.values(merged.meta || {}).some(value =>
            Array.isArray(value) ? value.length > 0 : Boolean(value))) {
          pp660Register(merged);
          pp660Save();
        }
      }
      const stored = gameFor(id);
      if (!stored || needsGameMetadata(stored) || (needPopularity && stored.meta?.igdbRatingCount === undefined)) {
        const until = Date.now() + day;
        retryAfter.set(id, until);
        const active = Object.entries(readPref<Record<string, number>>(cooldownKey, {}))
          .filter(([, expiry]) => expiry > Date.now());
        writePref(cooldownKey, { ...Object.fromEntries(active), [id]: until });
      }
      return stored;
    } catch {
      retryAfter.set(id, Date.now() + 5 * 60 * 1000);
      return gameFor(id);
    }
  })().finally(() => recoveryJobs.delete(id));
  recoveryJobs.set(id, job);
  return job;
}

export function recoverSavedGameMetadata() {
  function visit(value: unknown) {
    if (typeof value === 'string') {
      if (igdbId(value) !== undefined) void recoverGameMetadata(value);
      return;
    }
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (!value || typeof value !== 'object') return;
    const record = value as Record<string, unknown>;
    const id = record.gameId || record.id;
    if (typeof id === 'string' && igdbId(id) !== undefined) {
      void recoverGameMetadata(id, typeof record.name === 'string' ? record.name : id);
    }
    for (const key of ['games', 'tiers', 'pool', 'list', 'd', 'cover', 'coverId']) {
      const entry = record[key];
      if (key === 'tiers' && entry && typeof entry === 'object') Object.values(entry).forEach(visit);
      else visit(entry);
    }
  }
  for (const key of ['reviews.v1', 'draft.v1', 'activity.v1', 'backlog.v1', 'favorites',
    'journal.v1', 'journalPins', 'collections.v6', 'tierlists.v6', 'tierDrafts', 'customGames']) {
    visit(readPref('playprint.' + key, []));
  }
}
