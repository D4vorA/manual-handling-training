import Image from 'next/image';
import { Phone, Mail, ExternalLink } from 'lucide-react';
import { BOOKING_URL, PHONE, PHONE_HREF, EMAIL_HREF } from '@/lib/seo';

interface BookCtaProps {
  variant?: 'hero' | 'inline' | 'footer';
  heading?: string;
  subtext?: string;
}

export default function BookCta({
  variant = 'inline',
  heading = 'Book Manual Handling Training',
  subtext = 'HSA-compliant training delivered on-site across Ireland or at our Dunshaughlin facility.',
}: BookCtaProps) {
  if (variant === 'hero') {
    return (
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary px-8 py-3.5 text-base"
        >
          Book Your Course
          <ExternalLink className="h-4 w-4" />
        </a>
        <a href={PHONE_HREF} className="btn-ghost-on-dark px-8 py-3.5 text-base">
          <Phone className="h-4 w-4" />
          {PHONE}
        </a>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Book Online
          <ExternalLink className="h-4 w-4" />
        </a>
        <a
          href={PHONE_HREF}
          className="btn-ghost-on-dark border-stone-700 hover:border-stone-500"
        >
          <Phone className="h-4 w-4" />
          {PHONE}
        </a>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-[2rem] mesh-premium px-7 py-12 text-white grain-overlay md:px-12 md:py-14">
      <Image
        src="/images/ireland-coverage.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-stone-950/55" aria-hidden="true" />
      <div className="absolute inset-0 grid-lines" aria-hidden="true" />
      <div
        className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
        <div className="max-w-2xl">
          <p className="label-mono mb-5">Get started</p>
          <h2 className="font-display text-3xl leading-[1.08] text-white md:text-[2.5rem]">{heading}</h2>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-stone-400">{subtext}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Your Course
              <ExternalLink className="h-4 w-4" />
            </a>
            <a href={PHONE_HREF} className="btn-ghost-on-dark">
              <Phone className="h-4 w-4" />
              {PHONE}
            </a>
            <a href={EMAIL_HREF} className="btn-ghost-on-dark">
              <Mail className="h-4 w-4" />
              Email Us
            </a>
          </div>
        </div>
        <div className="photo-frame photo-frame-dark relative hidden aspect-[4/3] overflow-hidden rounded-[1.75rem] lg:block">
          <Image
            src="/images/hero-training.png"
            alt="Manual handling training session with instructor and participants"
            fill
            sizes="40vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-stone-950/40 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
