// Fake data to demonstrate the screens

export const currentUser = {
  name: 'Bella',
};

export const myGarden = {
  title: 'My Garden',
  membersCount: 1,
};

// Existing CareBell features. When one is done, CareBell records it automatically.
export const activities = [
  { id: 'exercise', type: 'physical', name: 'Guided exercise with the coach', water: 5, note: 'A seated version is available' },
  { id: 'call', type: 'social', name: 'Call a friend', water: 3 },
  { id: 'video', type: 'social', name: 'Join a video room', water: 3, note: 'Or send a voice message instead' },
  { id: 'memory', type: 'mind', name: 'Share a memory with Bella', water: 3 },
  { id: 'news', type: 'mind', name: 'Talk with Bella about the news', water: 2 },
];

// Watering a friend's tree counts as "Helping others"
export const helpFriendWater = 2;

export const groupGarden = {
  title: 'The Levi Family Garden',
  manager: 'Michal (daughter)',
  milestone: { name: 'Family picnic in the park 🧺', goal: 250 },
  members: [
    { id: 1, name: 'Bella', isMe: true },
    { id: 2, name: 'Shimon', treeType: 'orange', growth: 60 },
    { id: 3, name: 'Rachel', treeType: 'lemon', growth: 42 },
    { id: 4, name: 'Yossi', treeType: 'olive', growth: 4 },
  ],
  // Only the kind of contribution is shown, never the content
  recentActivity: [
    'Shimon did an exercise 💧',
    'Yossi shared a memory with Bella 💧',
    'Rachel called a friend 💧',
  ],
};
