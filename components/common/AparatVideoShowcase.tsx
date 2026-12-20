import { Film, Play } from "lucide-react";

const videos = [
  {
    id: "aparat-intro",
    title: "معرفی خدمات و کارگاه هیدرولیک صوفی",
    hash: "PLACEHOLDER_a1b2c",
    description: "آشنایی با خدمات تخصصی و فضای کارگاه هیدرولیک صوفی.",
    duration: "نمونه · ۰۳:۲۸",
  },
  {
    id: "aparat-calibration",
    title: "تست و کالیبراسیون یونیت هیدرولیک",
    hash: "PLACEHOLDER_x9y8z",
    description: "مروری بر مراحل تست و تنظیم عملکرد یونیت‌های هیدرولیک.",
    duration: "نمونه · ۰۵:۱۲",
  },
  {
    id: "aparat-cylinder",
    title: "ساخت و بازسازی جک‌های هیدرولیک صنعتی",
    hash: "PLACEHOLDER_m4n5p",
    description: "نمایی از فرایند ساخت و بازسازی جک‌های هیدرولیک صنعتی.",
    duration: "نمونه · ۰۴:۴۶",
  },
] as const;

export default function AparatVideoShowcase() {
  return (
    <section className="relative overflow-hidden bg-[#10243a] py-14 text-white md:py-20" dir="rtl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)] [background-size:48px_48px]"
      />
      <div className="container-site relative">
        <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ffb51b]/25 bg-[#ffb51b]/10 px-3 py-1.5 text-[11px] font-bold text-[#ffcf66]">
              <Film size={14} /> رسانهٔ آپارات
            </span>
            <h2 className="mt-4 text-2xl font-black leading-relaxed md:text-3xl">
              رسانه هیدرولیک صوفی
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-white/65">
              ویدیوهای آموزشی و معرفی خدمات صنعتی؛ از کارگاه تا راهکار نهایی.
            </p>
          </div>
          <a
            href="https://www.aparat.com/Hydraulicsoufi"
            target="_blank"
            rel="noreferrer"
            className="w-fit rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white/85 transition-all hover:border-[#ffb51b]/50 hover:bg-[#ffb51b]/10 hover:text-[#ffcf66]"
          >
            مشاهده کانال آپارات
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {videos.map((video) => (
            <article
              key={video.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#163252] shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ffb51b]/35"
            >
              <div className="relative aspect-video overflow-hidden bg-[#071827]">
                <iframe
                  title={video.title}
                  src={`https://www.aparat.com/video/video/embed/videohash/${video.hash}/vt/frame`}
                  className="absolute inset-0 h-full w-full"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#071827]/15 transition-colors group-hover:bg-[#071827]/5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/45 bg-[#ffb51b]/90 text-[#10243a] shadow-lg transition-transform group-hover:scale-110">
                    <Play size={19} fill="currentColor" />
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-md border border-white/10 bg-[#071827]/75 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                    {video.duration}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-black leading-6 text-white transition-colors group-hover:text-[#ffcf66]">
                  {video.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-white/60">
                  {video.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[11px] leading-6 text-white/45">
          hashهای PLACEHOLDER نمونه‌اند؛ هرکدام را با hash واقعی ویدئوی کانال
          جایگزین کنید. زمان‌های نمایش‌داده‌شده نیز نمونه هستند.
        </p>
      </div>
    </section>
  );
}
