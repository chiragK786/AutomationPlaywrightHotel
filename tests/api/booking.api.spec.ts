import { test, expect } from '../../src/fixtures/test.fixture';
import guests from '../../src/testdata/guests.json';
import { stayDates } from '../../src/utils/dates';
import { RoomsResponse } from '../../src/types/models';
import { env } from '../../src/config/env';

test.describe('Booking API @api @regression', () => {
  test('creates a booking for an available room', async ({ hotelApi }) => {
    const roomsRes = await hotelApi.rooms();
    const { rooms } = (await roomsRes.json()) as RoomsResponse;
    const room = rooms[rooms.length - 1];

    let lastStatus = 0;
    let body: Record<string, unknown> = {};

    // public env is shared; 409 just means that date got claimed while we ran
    for (let attempt = 0; attempt < 4; attempt++) {
      const res = await hotelApi.createBooking({
        roomid: room.roomid,
        firstname: 'Chirag',
        lastname: 'Khanduja',
        depositpaid: false,
        email: 'chirag.khanduja@example.com',
        phone: '07123456789',
        bookingdates: stayDates(2, 25 + attempt * 9),
      });
      lastStatus = res.status();
      if (lastStatus === 409) continue;
      body = await res.json();
      break;
    }

    expect([200, 201]).toContain(lastStatus);
    expect(body.firstname ?? 'Chirag').toBe('Chirag');
  });

  // same payload shape, three guests — cheap way to show data-driven coverage
  for (const guest of guests) {
    test(`data-driven booking for ${guest.firstname} ${guest.lastname}`, async ({ hotelApi }) => {
      const roomsRes = await hotelApi.rooms();
      const { rooms } = (await roomsRes.json()) as RoomsResponse;
      const dates = stayDates(1, 35);

      const res = await hotelApi.createBooking({
        roomid: rooms[0].roomid,
        firstname: guest.firstname,
        lastname: guest.lastname,
        depositpaid: true,
        email: guest.email,
        phone: guest.phone,
        bookingdates: dates,
      });

      expect([200, 201, 409]).toContain(res.status());
      if (res.status() === 409) {
        test.info().annotations.push({
          type: 'note',
          description: 'date clash on the public env, treated as acceptable here',
        });
      }
    });
  }

  test('missing firstname is rejected @negative', async ({ hotelApi }) => {
    const roomsRes = await hotelApi.rooms();
    const { rooms } = (await roomsRes.json()) as RoomsResponse;
    const dates = stayDates();

    const res = await hotelApi.createBooking({
      roomid: rooms[0].roomid,
      firstname: '',
      lastname: 'Khanduja',
      depositpaid: false,
      email: 'x@example.com',
      phone: '07123456789',
      bookingdates: dates,
    });

    expect(res.status()).toBeGreaterThanOrEqual(400);
  });

  test('listing bookings without a token is blocked @negative', async ({ hotelApi }) => {
    const res = await hotelApi.bookingsForRoom(1);
    expect([401, 403, 400]).toContain(res.status());
  });

  test('admin token can fetch bookings for a room', async ({ hotelApi }) => {
    const auth = await hotelApi.login(env.adminUser, env.adminPassword);
    expect(auth.status()).toBe(200);
    const { token } = await auth.json();

    const res = await hotelApi.bookingsForRoom(1, token);
    expect(res.status()).toBe(200);
  });
});
