import { test, expect } from '../../src/fixtures/test.fixture';
import { stayDates } from '../../src/utils/dates';
import { RoomsResponse } from '../../src/types/models';

test.describe('Room API @api @smoke', () => {
  test('lists rooms with the fields we book against', async ({ hotelApi }) => {
    const res = await hotelApi.rooms();
    expect(res.status()).toBe(200);

    const body = (await res.json()) as RoomsResponse;
    expect(body.rooms.length).toBeGreaterThan(0);

    for (const room of body.rooms) {
      expect(room.roomid).toBeGreaterThan(0);
      expect(room.type).toBeTruthy();
      expect(room.roomPrice).toBeGreaterThan(0);
    }
  });

  test('availability query still returns a rooms array', async ({ hotelApi }) => {
    const { checkin, checkout } = stayDates(1, 30);
    const res = await hotelApi.rooms(checkin, checkout);
    expect(res.status()).toBe(200);

    const body = (await res.json()) as RoomsResponse;
    expect(Array.isArray(body.rooms)).toBe(true);
  });

  test('branding payload has hotel name and contact', async ({ hotelApi }) => {
    const res = await hotelApi.branding();
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.name).toMatch(/Shady Meadows/i);
    expect(body.contact.phone).toBeTruthy();
    expect(body.contact.email).toContain('@');
  });
});
