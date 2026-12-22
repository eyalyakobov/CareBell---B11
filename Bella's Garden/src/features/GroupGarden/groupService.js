// The starting growth of each friend's tree: { memberId: growth }
export function initFriends(members) {
  return Object.fromEntries(members.filter(m => !m.isMe).map(m => [m.id, m.growth]));
}

// My growth plus the growth of all my friends
export function calcGroupTotal(myGrowth, friendsGrowth) {
  return myGrowth + Object.values(friendsGrowth).reduce((sum, g) => sum + g, 0);
}

// Returns a new object where one friend's tree got water
export function waterFriend(friendsGrowth, friendId, amount) {
  return { ...friendsGrowth, [friendId]: friendsGrowth[friendId] + amount };
}
