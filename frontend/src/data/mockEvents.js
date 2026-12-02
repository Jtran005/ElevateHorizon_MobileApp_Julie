function getDateOffset(daysFromToday = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getTodayDate() {
  return getDateOffset(0);
}

export const mockEvents = [
  {
    id: 1,
    title: "Morning Yoga",
    date: getDateOffset(0),
    startTime: "08:30",
    endTime: "09:15",
    location: "Community Hall",
    category: "Fitness",
    description:
      "Enjoy a refreshing yoga session to start your day. This class is for beginners or all levels, focusing on flexibility, strength, and mental calm.",
    capacity: 15,
    spotsRemaining: 5,
    isCancelled: false
  },
  {
    id: 2,
    title: "Trail Walk",
    date: getDateOffset(0),
    startTime: "11:30",
    endTime: "14:30",
    location: "Forest Trails",
    category: "Outdoors",
    description:
      "A guided social walk through the local forest trails followed by light refreshments.",
    capacity: 20,
    spotsRemaining: 15,
    isCancelled: false
  },
  {
    id: 3,
    title: "Beach Run",
    date: getDateOffset(1),
    startTime: "11:40",
    endTime: "15:30",
    location: "Sandy Beach",
    category: "Athletics",
    description:
      "Friendly coastal group run for joggers and walkers of all speeds.",
    capacity: 25,
    spotsRemaining: 3,
    isCancelled: false
  },
  {
    id: 4,
    title: "Family Movie Night",
    date: getDateOffset(1),
    startTime: "19:00",
    endTime: "21:30",
    location: "Civic Green Lawn",
    category: "Family",
    description:
      "Bring a picnic blanket and enjoy a family-friendly outdoor screening under the stars.",
    capacity: 50,
    spotsRemaining: 22,
    isCancelled: false
  }
];