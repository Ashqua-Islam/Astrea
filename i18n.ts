import { getRequestConfig } from 'next-intl/server';

const locales = ['en', 'hi'];
const defaultLocale = 'en';

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`./messages/${locale}.json`)).default,
}));

export { locales, defaultLocale };
