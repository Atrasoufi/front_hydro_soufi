const aparatVideos = [
  {
    id: "aparat-showcase-1",
    title: "معرفی خدمات هیدرولیک صوفی",
    hash: "REPLACE_WITH_APARAT_VIDEO_HASH_1",
    description: "ویدئوی معرفی خدمات و راهکارهای هیدرولیک صوفی.",
  },
  {
    id: "aparat-showcase-2",
    title: "تجهیزات و راهکارهای هیدرولیک",
    hash: "REPLACE_WITH_APARAT_VIDEO_HASH_2",
    description: "ویدئویی از تجهیزات و راهکارهای تخصصی هیدرولیک.",
  },
  {
    id: "aparat-showcase-3",
    title: "پروژه‌ها و خدمات فنی",
    hash: "REPLACE_WITH_APARAT_VIDEO_HASH_3",
    description: "نمایی از پروژه‌ها، تعمیرات و پشتیبانی فنی.",
  },
] as const;

export default function AparatVideoGrid() {
  return (
    <section className="bg-[#071827] py-12 text-white md:py-16" dir="rtl">
      <div className="container-site">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-black text-[#ffb51b]">ویدئوهای آپارات</p>
            <h2 className="mt-2 text-2xl font-black md:text-3xl">
              هیدرولیک صوفی را بیشتر بشناسید
            </h2>
            <p className="mt-3 max-w-2xl text-xs leading-7 text-white/65">
              ویدئوهای معرفی خدمات، تجهیزات و پروژه‌های تخصصی ما.
            </p>
          </div>
          <a
            href="https://www.aparat.com/Hydraulicsoufi"
            target="_blank"
            rel="noreferrer"
            className="w-fit text-xs font-bold text-[#ffb51b] transition hover:text-white"
          >
            مشاهده کانال آپارات
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {aparatVideos.map((video) => (
            <article
              key={video.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
            >
              <div className="relative aspect-video bg-black">
                <iframe
                  title={video.title}
                  src={`https://www.aparat.com/video/video/embed/videohash/${video.hash}/vt/frame`}
                  className="absolute inset-0 h-full w-full"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <div className="p-4">
                <h3 className="text-sm font-black text-[#ffb51b]">
                  {video.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-white/65">
                  {video.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-[11px] leading-6 text-white/45">
          برای فعال‌شدن هر ویدئو، مقدار REPLACE_WITH_APARAT_VIDEO_HASH را در
          آرایهٔ aparatVideos با hash واقعی همان ویدئو جایگزین کنید.
        </p>
      </div>
    </section>
  );
}
