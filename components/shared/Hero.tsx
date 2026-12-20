import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, MessageCircle } from 'lucide-react';

export default function Hero({
  title,
  eyebrow,
  description,
  image,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  image: string;
}) {
  return (
    <section
      className="relative overflow-hidden bg-[#071827] text-white shadow-hero"
      dir="rtl"
    >
      {/* Background */}
        <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark overlay - stronger behind the text on the right */}
        <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(3,13,23,.97)_0%,rgba(3,13,23,.82)_32%,rgba(3,13,23,.35)_62%,rgba(3,13,23,.06)_100%)]" />

        {/* Subtle technical blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.16)_1px,transparent_1px)] [background-size:42px_42px] [mask-image:linear-gradient(270deg,black,transparent_75%)]"
        />

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071827]/65 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-site relative z-10 flex min-h-[320px] items-center py-10 sm:min-h-[330px] sm:py-12 md:min-h-[355px] md:py-16">
        <div className="w-full max-w-[570px]">
          {eyebrow && (
            <div className="mb-3 text-sm font-extrabold text-[#ffb51b]">
              {eyebrow}
            </div>
          )}

          <h1 className="text-[29px] font-black leading-[1.55] tracking-tight sm:text-[34px] md:text-[45px]">
            {title}
          </h1>

          {description && (
            <p className="mt-3 max-w-[520px] text-[13px] leading-7 text-white/85 sm:text-[14px] sm:leading-8 md:text-[16px]">
              {description}
            </p>
          )}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="#consult"
              className="gold-btn w-full min-h-12 px-6 shadow-[0_8px_24px_rgba(255,181,27,.2)] transition-all hover:-translate-y-0.5 sm:w-auto"
            >
              مشاوره و استعلام قیمت
              <MessageCircle size={15} />
            </Link>

            <Link
              href="/products"
              className="dark-btn w-full min-h-12 border border-white/20 px-6 shadow-lg transition-all hover:border-[#ffb51b]/60 sm:w-auto"
            >
              مشاهده محصولات
              <ArrowLeft size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
