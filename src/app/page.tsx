import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { PostList } from "@/components/site/post-list";
import { TFlareHero } from "@/components/site/t-flare-hero";
import { getAllPosts, getAllProjects } from "@/lib/content";

const highlights = [
  {
    slug: "trip-timelines",
    summary: "Vote on ideas with friends and turn them into a day-by-day itinerary.",
  },
  {
    slug: "what-to-get-me",
    summary: "Share wishlists and claim gifts without spoiling the surprise.",
  },
];

export default function Home() {
  const projects = getAllProjects();
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="grid items-center pb-14 md:min-h-[min(78svh,48rem)] md:grid-cols-2 md:py-12">
        <div className="relative h-[clamp(15rem,40svh,26rem)] md:order-last md:h-auto md:aspect-square">
          <TFlareHero />
        </div>
        <div>
          <h1 className="text-[clamp(3rem,8vw,6.75rem)] leading-[0.94] tracking-tight text-zinc-50">
            Tom <span className="italic text-emerald-300 md:block">Carmichael</span>
          </h1>
          <p className="mt-6 max-w-sm text-xl leading-relaxed text-zinc-300">
            I build AI tools for property managers at{" "}
            <a
              className="underline decoration-zinc-600 underline-offset-4 hover:text-emerald-300"
              href="https://www.askvinny.com/"
            >
              Vinny
            </a>{" "}
            and make apps for friends and families at{" "}
            <a
              className="underline decoration-zinc-600 underline-offset-4 hover:text-emerald-300"
              href="https://skydunes.dev"
            >
              SkyDunes
            </a>
            , the company I founded.
          </p>
          <div className="mt-8 flex items-center gap-7 text-lg">
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-100"
            >
              Selected work <ArrowDown size={16} aria-hidden />
            </a>
            <Link href="/tech-stack" className="text-zinc-300 hover:text-white">
              My stack
            </Link>
          </div>
        </div>
      </section>
      <section
        id="work"
        className="scroll-mt-16 border-t border-white/15 py-12 md:grid md:grid-cols-3 md:py-16"
      >
        <h2 className="mb-6 text-2xl italic text-emerald-300">Selected work</h2>
        <div className="md:col-span-2">
          {highlights.map(({ slug, summary }) => {
            const project = projects.find((item) => item.slug === slug);
            if (!project) return null;
            return (
              <Link
                key={slug}
                href={`/projects#${slug}`}
                className="group flex items-center justify-between gap-4 border-b border-white/10 py-6 first:pt-0"
              >
                <div>
                  <h3 className="text-3xl tracking-tight text-zinc-50 transition-colors group-hover:text-emerald-300">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-lg text-zinc-400">{summary}</p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="shrink-0 text-zinc-500 group-hover:text-emerald-300"
                />
              </Link>
            );
          })}
          <Link href="/projects" className="mt-6 inline-block text-zinc-300 hover:text-emerald-300">
            All projects →
          </Link>
        </div>
      </section>
      <section className="border-t border-white/15 py-12 md:grid md:grid-cols-3 md:py-16">
        <h2 className="mb-6 text-2xl italic text-emerald-300">Writing</h2>
        <div className="md:col-span-2">
          <PostList posts={getAllPosts().slice(0, 3)} />
          <Link href="/posts" className="text-zinc-300 hover:text-emerald-300">
            All posts →
          </Link>
        </div>
      </section>
    </div>
  );
}
