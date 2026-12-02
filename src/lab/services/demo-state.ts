import { activity, achievements, comments, games, notifications, profiles, reviews, tierLists } from '../fixtures/sample-data.js';
import type { ActivityPost, SavedReview } from '../../domain/models.js';
import { community } from '../../services/runtime.js';
import { volatileStore } from '../core/session-store.js';

const memory = new Map<string, unknown>();
const followerSeeds: Record<string, string[]> = {
  'user-aurora': ['user-milo', 'user-jules'],
  'user-milo': ['user-aurora'],
  'user-jules': ['user-aurora', 'user-milo'],
};

const ownReview: SavedReview = {
  id: 'lab-review-aurora-mosslight', name: 'Mosslight', gameId: 'game-mosslight', saved: Date.now() - 7200000,
  overall: 4.55, deep: false, weights: [2, 2, 2], direct: [null, null, null],
  details: Array.from({ length: 3 }, () => Array(6).fill(null)), awards: {}, cursor: [0, 0, 0],
  expanded: [false, false, false], note: 'A cozy little world with clever echoes and a soundtrack that stays with you.',
  calculatedScore: 91, finalScore: 91,
};

export function demoPosts(): ActivityPost[] {
  const ids = ['review-002', 'review-003'];
  return reviews.filter(review => ids.includes(review.id)).map((review, index) => {
    const person = profiles.find(profile => profile.name === review.author)!;
    const game = games.find(item => item.title === review.game)!;
    return {
      id: review.id, postId: review.id, authorId: person.id, displayName: person.name,
      name: game.title, gameId: game.id, type: 'review', time: Date.now() - (index + 1) * 3600000,
      score: review.score, finalScore: review.score, note: review.text, feedLikes: review.likes,
      color: index ? '#d07852' : '#5b8a83', iconColor: '#ffffff', icon: index ? 2 : 1,
      favorites: person.favorites,
    };
  });
}

export function demoProfile(id: string) { return profiles.find(profile => profile.id === id); }

export function following() { return community.followGraph?.following ?? new Set<string>(); }
export function followers() { return community.followGraph?.followers ?? new Set<string>(); }

export function toggleFollow(id: string) {
  if (!community.followGraph || id === 'user-aurora') return;
  const outgoing = community.followGraph.following;
  if (outgoing.has(id)) {
    outgoing.delete(id);
  } else {
    outgoing.add(id);
  }
}

export function demoAchievements() { return achievements; }
export function demoActivity() { return activity; }
export function demoNotifications() { return notifications; }

export function seedDemoPreferences() {
  const seed: Record<string, unknown> = {
    'playprint.reviews.v1': [ownReview],
    'playprint.profile64': { name: 'Aurora Kim', bio: profiles[0].bio, icon: 1, color: '#5b8a83', iconColor: '#ffffff' },
    'playprint.favorites': ['game-mosslight', 'game-starfell', 'game-tiny-orbits'],
    'playprint.backlog.v1': ['game-starfell', 'game-neon-drift', 'game-tiny-orbits'],
    'playprint.backlogDates': {
      'game-starfell': Date.now() - 86400000 * 4, 'game-neon-drift': Date.now() - 86400000 * 2,
      'game-tiny-orbits': Date.now() - 86400000,
    },
    'playprint.activity.v1': [
      { id: 'lab-status-aurora', gameId: 'game-mosslight', name: 'Mosslight', status: 'Playing', action: 'Started playing', time: Date.now() - 3600000 },
    ],
    'playprint.tierlists.v6': [{ id: 'lab-comfort-list', name: 'Comfort Games', tiers: { S: ['game-mosslight'], A: ['game-tiny-orbits'], B: ['game-neon-drift'], C: [], D: [], F: [] }, pool: [] }],
    'playprint.collections.v6': [],
    'playprint.theme': 'dark', 'playprint.accent': 0,
  };
  for (const [key, value] of Object.entries(seed)) volatileStore.write(key, JSON.stringify(value));
  memory.clear();
}

export function getMemory<T>(key: string, fallback: T): T {
  return (memory.get(key) as T | undefined) ?? fallback;
}

export function setMemory<T>(key: string, value: T) { memory.set(key, value); }

export function seedComments(postId: string) {
  if (memory.has(`comments:${postId}`)) return;
  const related = comments.filter(comment => comment.reviewId === postId);
  const authorId = (name: string) => profiles.find(profile => profile.name === name)?.id || 'user-aurora';
  memory.set(`comments:${postId}`, related.flatMap(comment => [
    { id: comment.id, authorId: authorId(comment.author), time: Date.now() - 3600000, text: comment.text },
    ...comment.replies.map(reply => ({ id: reply.id, authorId: authorId(reply.author), parentId: comment.id, time: Date.now() - 1800000, text: reply.text })),
  ]));
}

export function resetDemoMemory() { memory.clear(); }
