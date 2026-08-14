import { uniqueSuffix } from './dates';
import { ContactPayload, GuestDetails } from '../types/models';

export function buildGuest(overrides: Partial<GuestDetails> = {}): GuestDetails {
  const tag = uniqueSuffix();
  return {
    firstname: 'Chirag',
    lastname: `Khan${tag}`.slice(0, 18),
    email: `chirag.khanduja+${tag}@mailinator.com`,
    phone: '07123456789',
    ...overrides,
  };
}

export function buildContact(overrides: Partial<ContactPayload> = {}): ContactPayload {
  const tag = uniqueSuffix();
  return {
    name: 'Chirag Khanduja',
    email: `chirag.khanduja+${tag}@mailinator.com`,
    phone: '07123456789',
    subject: 'Question about weekend stay',
    description:
      'Hi, could you confirm if breakfast is included for a Friday to Sunday stay? Also, is late checkout possible on Sunday? Thanks.',
    ...overrides,
  };
}
