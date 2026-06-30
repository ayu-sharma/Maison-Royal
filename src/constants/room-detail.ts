/** Constants for the room detail view (`components/rooms/room-detail`). */

export const ROOM_DETAIL_TABS = ["Overview", "Amenities", "Policies", "Reviews"] as const;

export const ROOM_POLICIES = [
  "Check-in 2:00 PM · Check-out 12:00 PM",
  "Complimentary cancellation up to 48 hours before arrival",
  "Children below 6 stay free with existing bedding",
  "Valid government photo ID required at check-in",
  "Pets welcome in select suites on request",
];

export const ROOM_SAMPLE_REVIEWS = [
  { name: "Priya N.", rating: 5, text: "Impeccable service and the most comfortable bed I've ever slept in." },
  { name: "Daniel R.", rating: 5, text: "The view was breathtaking and the butler service was beyond five-star." },
  { name: "Meera S.", rating: 4, text: "Stunning interiors. Loved the rain shower and the turndown service." },
];
