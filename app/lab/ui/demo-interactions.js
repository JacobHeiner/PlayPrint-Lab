import { community, session } from '../../services/runtime.js';
import { openLocalComments } from '../../services/comments.js';
import { esc } from '../../ui/dom.js';
import { render } from '../../ui/shell.js';
import { feedView, pp656Card, pp657Bell } from '../../ui/feed.js';
import { reviewLibrary } from '../../state/review-library.js';
import { gameKey } from '../../services/catalog.js';
import { score } from '../../domain/scoring.js';
import { navigation } from '../../state/navigation.js';
import { demoAchievements, demoNotifications, demoPosts, demoProfile, following, getMemory, seedComments, setMemory, toggleFollow } from '../services/demo-state.js';
import { profiles } from '../fixtures/sample-data.js';
let activeFindTab = 'Games';
let lastGameMarkup = '';
function drawUsers(query = '') {
    const target = document.querySelector('#pp651results');
    if (!target)
        return;
    const needle = query.trim().toLowerCase();
    const rows = profiles.filter(profile => profile.id !== 'user-aurora' &&
        (!needle || `${profile.name} ${profile.handle}`.toLowerCase().includes(needle)));
    const markup = rows.length ? rows.map(profile => `<div class="pp651row">
    <button data-lab-profile="${esc(profile.id)}"><span class="pp64avatar" aria-hidden="true">${esc(profile.avatar)}</span><strong>${esc(profile.name)}</strong></button>
    <button class="pp651follow ${following().has(profile.id) ? 'on' : ''}" data-lab-follow="${esc(profile.id)}">${following().has(profile.id) ? 'Following' : 'Follow'}</button>
  </div>`).join('') : '<p class="muted">No sample players match that search.</p>';
    if (target.dataset.labMarkup !== markup) {
        target.innerHTML = markup;
        target.dataset.labMarkup = markup;
    }
}
function profileDialog(id) {
    const profile = demoProfile(id);
    if (!profile)
        return;
    const outgoing = following().has(id);
    const d = document.createElement('dialog');
    d.className = 'v61dialog pp651dialog';
    d.innerHTML = `<div class="row"><span class="pp64avatar">${esc(profile.avatar)}</span><h2>${esc(profile.name)}</h2><button data-lab-close aria-label="Close">×</button></div>
    <p class="muted">${esc(profile.handle)}</p><p>${esc(profile.bio || '')}</p>
    <div class="profileCounters"><div class="profileCounter"><strong>${profile.followers + (outgoing ? 1 : 0)}</strong><span>Followers</span></div><div class="profileCounter"><strong>${profile.following.length}</strong><span>Following</span></div><div class="profileCounter"><strong>${profile.id === 'user-milo' ? 1 : 1}</strong><span>Reviews</span></div></div>
    <h3>All-Time Favorites</h3><p>${profile.favorites.map(id => esc(id.replace('game-', '').replaceAll('-', ' '))).join(' · ')}</p>
    <button class="pp64primary" data-lab-follow="${esc(id)}">${outgoing ? 'Following · Unfollow' : 'Follow'}</button>`;
    document.body.append(d);
    d.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button)
            return;
        if (button.hasAttribute('data-lab-close'))
            d.close();
        if (button.hasAttribute('data-lab-follow')) {
            toggleFollow(id);
            d.close();
            render();
            if (document.querySelector('#pp651results'))
                drawUsers(document.querySelector('#pp651query')?.value || '');
        }
    });
    d.addEventListener('close', () => d.remove());
    d.showModal();
}
function openNotifications() {
    feedView.pp657Notifications = demoNotifications().map(item => ({ ...item }));
    pp657Bell();
}
function drawGameCommunity() {
    const game = navigation.pp654Game;
    const target = document.querySelector('#pp654community');
    const scoreEl = document.querySelector('#pp656communityscore');
    const historyButton = document.querySelector('[data-665history]');
    if (!game || !target || !scoreEl) {
        lastGameMarkup = '';
        return;
    }
    const friends = demoPosts().filter(post => post.gameId === game.id);
    const mine = reviewLibrary.library.filter(review => gameKey(review) === game.id).map(review => ({
        ...review, type: 'review', time: review.saved, gameId: game.id, authorId: 'user-aurora',
        displayName: 'Aurora Kim', local: true, score: score(review), finalScore: score(review), feedLikes: 0,
    }));
    const all = [...mine, ...friends];
    const average = all.length ? Math.round(all.reduce((sum, post) => sum + (post.finalScore ?? post.score ?? 0), 0) / all.length) : null;
    scoreEl.textContent = average === null ? 'N/A' : String(average);
    if (historyButton)
        historyButton.disabled = !all.length;
    const tab = navigation.pp654Tab || 'Global';
    const visible = tab === 'Friends' ? all.filter(post => post.local || following().has(post.authorId || '')) : all.slice();
    if (tab === 'Popular')
        visible.sort((a, b) => (b.feedLikes || 0) - (a.feedLikes || 0));
    const html = visible.map(post => pp656Card(post, false, false, '', tab)).join('') || '<p class="muted">No fictional community reviews for this game in this feed.</p>';
    const signature = `${game.id}:${tab}:${average}:${html}`;
    if (signature !== lastGameMarkup) {
        target.innerHTML = `${html}<p class="muted">${all.length} fictional community ${all.length === 1 ? 'review' : 'reviews'}</p>`;
        lastGameMarkup = signature;
    }
}
export function initializeDemoInteractions() {
    // This is a fictional signed-in sandbox profile. No authentication SDK is used.
    session.guest = false;
    community.requireAccount = () => { };
    community.refreshFeed = () => render();
    community.reactionState = key => {
        const base = key ? (key.endsWith('review-002') ? 26 : 11) : 0;
        const mine = getMemory(`reaction:${key}`, false);
        return { count: base + (mine ? 1 : 0), mine: mine ? 'heart' : null };
    };
    community.toggleReaction = async (key, _id, button) => {
        const mine = !getMemory(`reaction:${key}`, false);
        setMemory(`reaction:${key}`, mine);
        const count = (key?.endsWith('review-002') ? 26 : 11) + (mine ? 1 : 0);
        button.setAttribute('aria-pressed', String(mine));
        button.innerHTML = `♥ ${count}`;
    };
    community.openComments = key => {
        if (!key)
            return;
        seedComments(key);
        openLocalComments(key, () => getMemory(`comments:${key}`, []), rows => setMemory(`comments:${key}`, rows));
    };
    community.publicProfile = () => '';
    community.demoProfile = id => {
        const profile = demoProfile(id);
        return profile ? { displayName: profile.name, icon: profile.name === 'Milo Reyes' ? 2 : 1, color: profile.name === 'Milo Reyes' ? '#d07852' : '#5b8a83', iconColor: '#ffffff' } : undefined;
    };
    openNotifications();
    document.addEventListener('click', event => {
        const target = event.target;
        const tab = target.closest('[data-651tab]');
        if (tab) {
            activeFindTab = tab.dataset['651tab'] || 'Games';
            tab.parentElement?.querySelectorAll('[data-651tab]').forEach(button => {
                const selected = button.dataset['651tab'] === activeFindTab;
                button.classList.toggle('chosen', selected);
                button.setAttribute('aria-pressed', String(selected));
            });
            if (activeFindTab === 'Users') {
                document.querySelector('#pp651query').placeholder = 'Search usernames';
                const explore = document.getElementById('find-explore');
                if (explore)
                    explore.hidden = true;
                drawUsers();
            }
            else {
                const explore = document.getElementById('find-explore');
                if (explore)
                    explore.hidden = false;
                document.querySelector('#pp651query').placeholder = 'Search games';
                const target = document.querySelector('#pp651results');
                if (target)
                    target.textContent = 'Search the fictional game catalog.';
            }
            return;
        }
        const profile = target.closest('[data-lab-profile],[data-651open]');
        if (profile) {
            event.preventDefault();
            event.stopImmediatePropagation();
            profileDialog(profile.dataset['labProfile'] || profile.dataset['651open'] || '');
            return;
        }
        const follow = target.closest('[data-lab-follow]');
        if (follow) {
            event.preventDefault();
            event.stopImmediatePropagation();
            const id = follow.dataset['labFollow'];
            toggleFollow(id);
            if (follow.closest('dialog')) {
                follow.closest('dialog').close();
                render();
            }
            else
                drawUsers(document.querySelector('#pp651query')?.value || '');
        }
    }, true);
    document.addEventListener('input', event => {
        if (event.target.id !== 'pp651query' || activeFindTab !== 'Users')
            return;
        drawUsers(event.target.value);
    });
    document.addEventListener('click', event => {
        const bell = event.target.closest('[data-657bell]');
        if (bell)
            openNotifications();
    });
    const observer = new MutationObserver(() => {
        if (document.querySelector('#pp651query') && activeFindTab === 'Users')
            drawUsers();
        drawGameCommunity();
    });
    observer.observe(document.querySelector('#app'), { childList: true, subtree: true });
}
export function achievementsMarkup() {
    return `<div class="lab-achievements">${demoAchievements().map(item => `<article class="lab-achievement ${item.earned ? 'earned' : ''}">
    <img src="./assets/lab/achievement-placeholder.svg" alt="" width="54" height="54">
    <span><strong>${esc(item.name)}</strong><small>${esc(item.description)}</small><small>${item.earned ? 'Earned' : esc(item.progress)}</small></span>
    <b>${item.earned ? '✓' : '◇'}</b>
  </article>`).join('')}</div>`;
}
