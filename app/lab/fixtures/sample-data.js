export const profiles = [
    { id: 'user-aurora', name: 'Aurora Kim', handle: '@auroraplays', avatar: 'AK', bio: 'Finding the little stories tucked inside big worlds.', followers: 84, following: ['user-milo', 'user-jules'], favorites: ['game-mosslight', 'game-starfell', 'game-tiny-orbits'] },
    { id: 'user-milo', name: 'Milo Reyes', handle: '@miloquest', avatar: 'MR', bio: 'RPGs, rainy day games, and side quests.', followers: 126, following: ['user-aurora'], favorites: ['game-starfell', 'game-neon-drift'] },
    { id: 'user-jules', name: 'Jules Bennett', handle: '@julesjoypad', avatar: 'JB', bio: 'Co-op nights and games that feel like home.', followers: 53, following: ['user-aurora', 'user-milo'], favorites: ['game-mosslight', 'game-tiny-orbits'] },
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
export const comments = [
    { id: 'comment-01', reviewId: 'review-001', author: 'Milo Reyes', text: 'That soundtrack is already in my playlist.', replies: [{ id: 'reply-01', author: 'Aurora Kim', text: 'The harbor theme is my favorite!' }] },
    { id: 'comment-02', reviewId: 'review-002', author: 'Jules Bennett', text: 'The little fishing town became my favorite place.', replies: [{ id: 'reply-02', author: 'Milo Reyes', text: 'Same. I kept finding reasons to go back.' }] },
    { id: 'comment-03', reviewId: 'review-003', author: 'Aurora Kim', text: 'The night races are so good with friends.', replies: [] },
];
export const activity = [
    { id: 'activity-01', type: 'achievement', user: 'Aurora Kim', detail: 'earned Wayfinder in Mosslight' },
    { id: 'activity-02', type: 'backlog', user: 'Milo Reyes', detail: 'added Starfell Harbor to their backlog' },
    { id: 'activity-03', type: 'review', user: 'Jules Bennett', detail: 'reviewed Neon Drift' },
    { id: 'activity-04', type: 'completed', user: 'Milo Reyes', detail: 'completed Tiny Orbits' },
];
export const tierLists = [
    { id: 'tierlist-01', owner: 'Jules Bennett', title: 'Comfort Games', tiers: { S: ['Mosslight'], A: ['Tiny Orbits'], B: ['Neon Drift'] } },
    { id: 'tierlist-02', owner: 'Aurora Kim', title: 'Best Worlds to Wander', tiers: { S: ['Starfell Harbor'], A: ['Mosslight'], B: ['Tiny Orbits'] } },
];
export const notifications = [
    { id: 'notice-01', from: 'user-milo', type: 'reaction', name: 'Milo Reyes', message: 'reacted to your Mosslight review', time: Date.now() - 7200000 },
    { id: 'notice-02', from: 'user-jules', type: 'follow', name: 'Jules Bennett', message: 'started following you', time: Date.now() - 86400000 },
];
export const achievements = [
    { id: 'wayfinder', name: 'Wayfinder', description: 'Write reviews for three different games.', progress: '3 of 3', earned: true },
    { id: 'conversation-starter', name: 'Conversation Starter', description: 'Join the conversation on a review.', progress: '1 of 1', earned: true },
    { id: 'genre-tourist', name: 'Genre Tourist', description: 'Review games from five genres.', progress: '3 of 5', earned: false },
    { id: 'backlog-builder', name: 'Backlog Builder', description: 'Add five games to your backlog.', progress: '3 of 5', earned: false },
];
