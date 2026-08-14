export type RoomType = 'Single' | 'Twin' | 'Double' | 'Family' | 'Suite';

export interface Room {
  roomid: number;
  roomName: string;
  type: string;
  accessible: boolean;
  image: string;
  description: string;
  features: string[];
  roomPrice: number;
}

export interface RoomsResponse {
  rooms: Room[];
}

export interface BookingDates {
  checkin: string;
  checkout: string;
}

export interface BookingPayload {
  roomid: number;
  firstname: string;
  lastname: string;
  depositpaid: boolean;
  email: string;
  phone: string;
  bookingdates: BookingDates;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  description: string;
}

export interface GuestDetails {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
}
