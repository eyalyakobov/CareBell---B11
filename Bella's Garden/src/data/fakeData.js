// Fake data to demonstrate the screens

export const currentUser = {
  name: 'Rachel',
};

export const myGarden = {
  title: 'My Garden',
  membersCount: 1,
};

// Existing CareBell features. When one is done, CareBell records it automatically.
export const activities = [
  { id: 'movement', type: 'physical', name: 'Movement video', water: 5 },
  { id: 'videoCall', type: 'social', name: 'Video call with friends', water: 3 },
  { id: 'bella', type: 'mind', name: 'Talk to Bella', water: 3 },
  { id: 'news', type: 'mind', name: 'Listen to the news', water: 2 },
  { id: 'games', type: 'mind', name: 'Play a game', water: 2 },
];

// Watering a friend's tree counts as "Helping others"
export const helpFriendWater = 2;

export const groupGarden = {
  title: 'Morning Walk Friends',
  manager: 'Shimon',
  milestone: { name: 'Coffee meetup', goal: 250 },
  members: [
    { id: 1, name: 'Rachel', isMe: true },
    { id: 2, name: 'Shimon', treeType: 'orange', growth: 60 },
    { id: 3, name: 'Miriam', treeType: 'lemon', growth: 42 },
    { id: 4, name: 'Yossi', treeType: 'olive', growth: 4 },
  ],
  // Only the kind of contribution is shown, never the content
  recentActivity: [
    'Shimon watched a movement video',
    'Yossi talked to Bella',
    'Miriam met friends via video call',
  ],
};
