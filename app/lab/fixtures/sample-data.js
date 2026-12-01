export const profiles = [
    { id: 'user-aurora', name: 'Aurora Kim', handle: '@auroraplays', avatar: 'AK', followers: 84, following: ['user-milo', 'user-jules'] },
    { id: 'user-milo', name: 'Milo Reyes', handle: '@miloquest', avatar: 'MR', followers: 126, following: ['user-aurora'] },
    { id: 'user-jules', name: 'Jules Bennett', handle: '@julesjoypad', avatar: 'JB', followers: 53, following: ['user-aurora', 'user-milo'] },
];
export const games = [
    { id: 'game-mosslight', title: 'Mosslight', platform: 'Nintendo Switch', score: 91, genre: 'Adventure' },
    { id: 'game-neon-drift', title: 'Neon Drift', platform: 'PC', score: 86, genre: 'Racing' },
    { id: 'game-starfell', title: 'Starfell Harbor', platform: 'PlayStation 5', score: 94, genre: 'RPG' },
    { id: 'game-tiny-orbits', title: 'Tiny Orbits', platform: 'Steam Deck', score: 82, genre: 'Puzzle' },
];
export const reviews = [
    { id: 'review-001', author: 'Aurora Kim', game: 'Mosslight', score: 91, text: 'A cozy little world with clever echoes and a soundtrack that stays with you.', likes: 18, reactions: ['💛', '👏', '🔥'], time: '2h ago' },
    { id: 'review-002', author: 'Milo Reyes', game: 'Starfell Harbor', score: 94, text: 'Every side path feels like it has a story worth finding.', likes: 26, reactions: ['🤯', '💛'], time: '5h ago' },
    { id: 'review-003', author: 'Jules Bennett', game: 'Neon Drift', score: 86, text: 'Fast, bright, and at its best when the whole crew is racing.', likes: 11, reactions: ['😂', '🔥'], time: '1d ago' },
];
export const comments = [{ id: 'comment-01', reviewId: 'review-001', author: 'Milo Reyes', text: 'That soundtrack is already in my playlist.', replies: [{ id: 'reply-01', author: 'Aurora Kim', text: 'The harbor theme is my favorite!' }] }];
export const activity = [{ id: 'activity-01', type: 'achievement', user: 'Aurora Kim', detail: 'earned Wayfinder in Mosslight' }, { id: 'activity-02', type: 'backlog', user: 'Milo Reyes', detail: 'added Starfell Harbor to their backlog' }];
export const tierLists = [{ id: 'tierlist-01', owner: 'Jules Bennett', title: 'Comfort Games', tiers: { S: ['Mosslight'], A: ['Tiny Orbits'], B: ['Neon Drift'] } }];
