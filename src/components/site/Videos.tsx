import { useState } from "react";
import { Play, Youtube, ArrowUpRight, Facebook } from "lucide-react";
import { VIDEOS, YOUTUBE_CHANNEL, FACEBOOK_PAGE } from "@/lib/hoga";

export default function Videos() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="bg-gradient-to-b from-[#fff3d6] via-[#e9fff4] to-paper">
      <div className="container-page py-20 md:py-28">
        <p className="eyebrow mb-4">Watch our story</p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl md:text-5xl max-w-3xl text-balance">See the children, hear their voices.</h2>
          <div className="flex flex-wrap gap-3"><a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#e85d2a] text-white px-6 py-3.5 text-sm font-semibold shadow-lg hover:bg-ink transition"><Youtube className="h-5 w-5" /> Our YouTube Channel <ArrowUpRight className="h-4 w-4" /></a><a href={FACEBOOK_PAGE} target="_blank" rel="noreferrer" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#1877f2] text-white px-6 py-3.5 text-sm font-semibold shadow-lg hover:bg-ink transition"><Facebook className="h-5 w-5" /> Follow on Facebook <ArrowUpRight className="h-4 w-4" /></a></div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((v) => (
            <article key={v.id} className="premium-card overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-hairline">
              <div className="relative aspect-video bg-ink">
                {active === v.id ? (
                  <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={v.title} className="absolute inset-0 h-full w-full" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
                ) : (
                  <button type="button" onClick={() => setActive(v.id)} aria-label={`Play video: ${v.title}`} className="group absolute inset-0 h-full w-full cursor-pointer">
                    <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt={v.title} className="h-full w-full object-cover object-[50%_25%]" loading="lazy" decoding="async" width={480} height={360} />
                    <span className="absolute inset-0 grid place-items-center bg-ink/25 transition group-hover:bg-ink/10">
                      <span className="grid h-16 w-16 place-items-center rounded-full bg-[#e85d2a] text-white shadow-2xl transition group-hover:scale-110"><Play className="h-7 w-7 fill-current" /></span>
                    </span>
                  </button>
                )}
              </div>
              <div className="p-6"><h3 className="font-serif text-xl">{v.title}</h3><p className="mt-1 text-muted-foreground">{v.note}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
