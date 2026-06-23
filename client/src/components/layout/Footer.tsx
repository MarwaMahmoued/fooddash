'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { UtensilsCrossed } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');

  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <UtensilsCrossed className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold">{tCommon('appName')}</span>
            </div>
            <p className="text-sm text-gray-500">{t('tagline')}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/" className="hover:text-primary transition-colors">{tNav('home')}</Link></li>
              <li><Link href="/menu" className="hover:text-primary transition-colors">{tNav('menu')}</Link></li>
              <li><Link href="/cart" className="hover:text-primary transition-colors">{tNav('cart')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t('contact')}</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>support@fooddash.com</li>
              <li>+971 50 123 4567</li>
              <li>Dubai, UAE</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} {tCommon('appName')}. {t('rights')}
        </div>
      </div>
    </footer>
  );
}
