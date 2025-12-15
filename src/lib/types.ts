export type User = {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'admin' | 'passenger' | 'driver';
  avatarUrl?: string;
};

export type Seat = {
  id: string;
  number: string;
  status: 'available' | 'booked';
}

export type Bus = {
  id: string;
  name: string;
  routeId: string;
  driverId?: string;
  location: {
    lat: number;
    lng: number;
  };
  seatStatus: {
    total: number;
    occupied: number;
  };
  seats: Seat[];
};

export type Stop = {
  id: string;
  name: string;
  location: {
    lat: number;
    lng: number;
  };
};

export type Route = {
  id: string;
  name:string;
  stops: string[]; // Array of stop IDs
};
