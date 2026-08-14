import { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '../config/env';
import { BookingPayload, ContactPayload } from '../types/models';

export class HotelApi {
  constructor(private readonly request: APIRequestContext) {}

  rooms(checkin?: string, checkout?: string): Promise<APIResponse> {
    const qs =
      checkin && checkout ? `?checkin=${checkin}&checkout=${checkout}` : '';
    return this.request.get(`${env.baseURL}/api/room${qs}`);
  }

  branding(): Promise<APIResponse> {
    return this.request.get(`${env.baseURL}/api/branding`);
  }

  login(username: string, password: string): Promise<APIResponse> {
    return this.request.post(`${env.baseURL}/api/auth/login`, {
      data: { username, password },
    });
  }

  createBooking(payload: BookingPayload): Promise<APIResponse> {
    return this.request.post(`${env.baseURL}/api/booking`, { data: payload });
  }

  sendMessage(payload: ContactPayload): Promise<APIResponse> {
    return this.request.post(`${env.baseURL}/api/message`, { data: payload });
  }

  bookingsForRoom(roomid: number, token?: string): Promise<APIResponse> {
    const headers = token ? { Cookie: `token=${token}` } : undefined;
    return this.request.get(`${env.baseURL}/api/booking?roomid=${roomid}`, { headers });
  }

  createRoom(token: string, body: Record<string, unknown>): Promise<APIResponse> {
    return this.request.post(`${env.baseURL}/api/room`, {
      headers: { Cookie: `token=${token}` },
      data: body,
    });
  }
}
