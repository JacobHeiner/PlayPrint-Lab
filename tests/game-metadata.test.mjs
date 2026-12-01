import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mergeCatalogPreferences, needsGameMetadata } from '../app/domain/game-metadata.js';
import { rankGames } from '../app/domain/search.js';
import {
  gameFor, gameKey, loadGameCatalog, mapGameMatches, onGameMetadata,
  pp660Restore, recoverGameMetadata, recoverSavedGameMetadata,
} from '../app/services/catalog.js';
import { session } from '../app/services/runtime.js';
import { combined, loadReviewLibrary } from '../app/state/review-library.js';

const catalogKey = 'playprint.igdbCatalog';
const cover = 'https://images.igdb.com/igdb/image/upload/t_cover_big/co123.jpg';
const record = (id, overrides = {}) => ({
  id, name: 'Saved game', cover,
  meta: { image: cover, released: '2001-01-01', developers: ['Studio'], genres: ['Action'],
    platforms: ['PC'], summary: 'Description', label: 'Main Game' },
  ...overrides,
});
const workerRow = (id, overrides = {}) => ({
  id, name: 'Recovered ' + id, cover: { image_id: 'co123' }, first_release_date: 978307200,
  involved_companies: [{ developer: true, company: { name: 'Studio' } }],
  genres: [{ name: 'Action' }], platforms: [{ name: 'PC' }], summary: 'Description',
  game_type: { type: 'Main Game' },
  ...overrides,
});

test('account merge preserves unrelated IDs, fills blanks, and keeps valid fields', () => {
  const a = [record('igdb:1', { name: 'igdb:1', meta: { genres: ['Existing'], summary: '' } }), record('igdb:2')];
  const b = [record('igdb:1'), record('igdb:3')];
  const merged = JSON.parse(mergeCatalogPreferences(JSON.stringify(a), JSON.stringify(b)));
  assert.deepEqual(merged.map(game => game.id), ['igdb:1', 'igdb:2', 'igdb:3']);
  assert.equal(merged[0].name, 'Saved game');
  assert.equal(merged[0].meta.summary, 'Description');
  assert.deepEqual(merged[0].meta.genres, ['Existing']);
  assert.equal(mergeCatalogPreferences(JSON.stringify(merged), JSON.stringify(b)), JSON.stringify(merged));
});

test('metadata recovery remains local and keeps the fictional catalog intact', async t => {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async value => { requests.push(String(value)); return Response.json([]); });
  session.storage = { read: () => null, write: () => {} };
  loadGameCatalog();
  assert.deepEqual((await recoverGameMetadata('igdb:1020')), undefined);
  assert.deepEqual(await recoverSavedGameMetadata(), undefined);
  assert.deepEqual(catalogNames(), ['Mosslight','Neon Drift','Starfell Harbor','Tiny Orbits']);
  assert.deepEqual(requests, []);
});

function catalogNames() { return ['Mosslight','Neon Drift','Starfell Harbor','Tiny Orbits'].filter(name => gameFor(name)); }

test('fictional catalog search and metadata recovery never request remote services', async t => {
  const { fetchGameMatches } = await import('../app/services/catalog.js');
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json([]));
  loadGameCatalog();
  assert.deepEqual((await fetchGameMatches('Moss','moss')).map(row => row.name), ['Mosslight']);
  assert.deepEqual(await fetchGameMatches('No matching game','no matching'), []);
  await recoverGameMetadata('igdb:1234');
  assert.equal(fetch.mock.callCount(), 0);
});
