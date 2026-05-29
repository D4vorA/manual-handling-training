import { ShieldCheck } from 'lucide-react';
import { PROVIDER_NAME, PROVIDER_URL } from '@/lib/seo';

interface ProviderTrustStripProps {
  dark?: boolean;
}

export default function ProviderTrustStrip({ dark = false }: ProviderTrustStripProps) {
  if (dark) {
    return (
      <div className="border-t border-stone-800 bg-stone-950 py-4">
        <div className="page-container flex flex-wrap items-center justify-center gap-2 text-sm text-stone-500">
          <ShieldCheck className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
          <span>
            Training delivered by{' '}
            <a
              href={PROVIDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-light underline underline-offset-2 transition-colors hover:opacity-80"
            >
              {PROVIDER_NAME}
            </a>
            {' '}— HSA-compliant provider, Dunshaughlin, Co. Meath
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="border-y border-stone-200/80 bg-white/60 py-5 backdrop-blur-sm">
      <div className="page-container flex flex-wrap items-center gap-4 text-sm text-stone-600">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-stone-50">
          <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
        </div>
        <span>
          Delivered by{' '}
          <a
            href={PROVIDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-primary/80"
          >
            {PROVIDER_NAME}
          </a>
          {' '}— established HSA-aligned training provider based in Dunshaughlin, Co. Meath
        </span>
      </div>
    </div>
  );
}
