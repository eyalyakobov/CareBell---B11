import { activities } from '../../data/fakeData.js';

const suggestedIds = ['movement', 'videoCall', 'games', 'bella'];

// The activities Bella suggests for today
export function getSuggestions() {
  return activities.filter(a => suggestedIds.includes(a.id));
}

// Total water from the activities recorded today
export function sumWater(recordedToday) {
  return recordedToday.reduce((sum, item) => sum + item.water, 0);
}
