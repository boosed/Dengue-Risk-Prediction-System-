// Fake district risk data — matches the shape our real FastAPI /predict endpoint will return later
const mockDistricts = [
  { name: "Colombo",    risk: "High",       cases: 12158,   lastUpdated: "2026-07-04" },
  { name: "Gampaha",    risk: "High",       cases: 11925,   lastUpdated: "2026-07-04" },
  { name: "Matara",     risk: "Medium",     cases: 4359,    lastUpdated: "2026-07-04" },
  { name: "Kalutara",   risk: "Medium",     cases: 4006,    lastUpdated: "2026-07-04" },
  { name: "Kandy",      risk: "Medium",     cases: 3670,    lastUpdated: "2026-07-04" },
  { name: "Ratnapura",  risk: "Low",        cases: 3557,    lastUpdated: "2026-07-04" },
  { name: "Galle",      risk: "Low",        cases: 3434,    lastUpdated: "2026-07-04" },
];
const mockContacts = [
  { id: 1, name: "S. Perera",   phone: "+94 71 234 5678", district: "Colombo" },
  { id: 2, name: "N. Fernando", phone: "+94 77 345 6789", district: "Colombo" },
  { id: 3, name: "K. Silva",    phone: "+94 76 456 7890", district: "Colombo" },
];


// Simulates a network request delay, like a real API call would have
function fakeDelay(data, ms = 500) {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}
export async function fetchDistricts() {
  return fakeDelay(mockDistricts);
}
export async function fetchContacts() {
  return fakeDelay(mockContacts);
}
export async function login(username, password) {
  // Fake check — later this becomes a real POST to your Node.js backend
  if (username && password) {
    return fakeDelay({ success: true, token: "fake-jwt-token", leaderName: username });
  }
  return fakeDelay({ success: false });
}