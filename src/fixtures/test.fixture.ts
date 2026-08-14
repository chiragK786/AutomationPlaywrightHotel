import { test as base } from '@playwright/test';
import { HotelApi } from '../api/hotel.api';
import { AdminLoginPage } from '../pages/admin-login.page';
import { AdminRoomsPage } from '../pages/admin-rooms.page';
import { HomePage } from '../pages/home.page';
import { ReservationPage } from '../pages/reservation.page';

type Pages = {
  homePage: HomePage;
  reservationPage: ReservationPage;
  adminLoginPage: AdminLoginPage;
  adminRoomsPage: AdminRoomsPage;
  hotelApi: HotelApi;
};

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  reservationPage: async ({ page }, use) => {
    await use(new ReservationPage(page));
  },
  adminLoginPage: async ({ page }, use) => {
    await use(new AdminLoginPage(page));
  },
  adminRoomsPage: async ({ page }, use) => {
    await use(new AdminRoomsPage(page));
  },
  hotelApi: async ({ request }, use) => {
    await use(new HotelApi(request));
  },
});

export { expect } from '@playwright/test';
