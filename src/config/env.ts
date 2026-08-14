import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function required(name: string, fallback: string): string {
  return process.env[name] && process.env[name]!.trim().length > 0
    ? process.env[name]!
    : fallback;
}

export const env = {
  baseURL: required('BASE_URL', 'https://automationintesting.online'),
  adminUser: required('ADMIN_USER', 'admin'),
  adminPassword: required('ADMIN_PASSWORD', 'password'),
};
