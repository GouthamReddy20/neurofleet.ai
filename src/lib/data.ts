import { User, Bus, Stop, Route, Seat } from './types';

export const users: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@fleetwise.ai', password: 'adminpassword', role: 'admin', avatarUrl: 'https://picsum.photos/seed/1/200' },
  { id: '2', name: 'Passenger User', email: 'passenger@fleetwise.ai', password: 'passengerpassword', role: 'passenger', avatarUrl: 'https://picsum.photos/seed/2/200' },
  { id: '3', name: 'Driver User', email: 'driver@fleetwise.ai', password: 'driverpassword', role: 'driver', avatarUrl: 'https://picsum.photos/seed/3/200' },
  { id: '4', name: 'Alice Johnson', email: 'alice@example.com', password: 'password123', role: 'passenger', avatarUrl: 'https://picsum.photos/seed/4/200' },
  { id: '5', name: 'Bob Williams', email: 'bob@example.com', password: 'password123', role: 'driver', avatarUrl: 'https://picsum.photos/seed/5/200' },
];

export const stops: Stop[] = [
  { id: 'stop-1', name: 'Central Station', location: { lat: 34.0522, lng: -118.2437 } },
  { id: 'stop-2', name: 'Grand Park', location: { lat: 34.055, lng: -118.245 } },
  { id: 'stop-3', name: 'Museum of Art', location: { lat: 34.062, lng: -118.25 } },
  { id: 'stop-4', name: 'City Library', location: { lat: 34.05, lng: -118.255 } },
  { id: 'stop-5', name: 'Tech Campus', location: { lat: 34.045, lng: -118.26 } },
  { id: 'stop-6', name: 'Ocean View Pier', location: { lat: 34.01, lng: -118.49 } },
  { id: 'stop-7', name: 'Mountain Vista', location: { lat: 34.1, lng: -118.3 } },
];

export const routes: Route[] = [
  { id: 'route-1', name: 'Downtown Express', stops: ['stop-1', 'stop-2', 'stop-3', 'stop-4', 'stop-5'] },
  { id: 'route-2', name: 'Scenic Route', stops: ['stop-1', 'stop-6', 'stop-7'] },
];

// Helper to generate seats for a bus
const generateSeats = (total: number, occupied: number): Seat[] => {
  const seats: Seat[] = [];
  for (let i = 1; i <= total; i++) {
    seats.push({
      id: `seat-${i}`,
      number: `S${i}`,
      status: 'available',
    });
  }
  // Mark some seats as booked
  for (let i = 0; i < occupied; i++) {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * total);
    } while (seats[randomIndex].status === 'booked');
    seats[randomIndex].status = 'booked';
  }
  return seats;
}

export const buses: Bus[] = [
  { 
    id: 'bus-01', 
    name: 'Express 101',
    routeId: 'route-1', 
    driverId: '3',
    location: { lat: 34.053, lng: -118.244 }, 
    seatStatus: { total: 40, occupied: 25 },
    seats: generateSeats(40, 25),
  },
  { 
    id: 'bus-02', 
    name: 'Metro 202',
    routeId: 'route-1', 
    driverId: '5',
    location: { lat: 34.058, lng: -118.248 }, 
    seatStatus: { total: 40, occupied: 15 },
    seats: generateSeats(40, 15),
  },
  { 
    id: 'bus-03',
    name: 'Coastal 301', 
    routeId: 'route-2', 
    location: { lat: 34.015, lng: -118.48 }, 
    seatStatus: { total: 30, occupied: 28 },
    seats: generateSeats(30, 28),
  },
];
