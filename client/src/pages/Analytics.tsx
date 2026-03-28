import {
  Activity,
  ArrowLeft,
  BarChart3,
  Clock3,
  Eye,
  Globe,
  MousePointerClick,
  TrendingUp,
  Users,
} from "lucide-react";

const today = new Date().toLocaleDateString(undefined, {
  year: "numeric",
  month: "long",
  day: "numeric",
});

const overviewStats = [
  { label: "Visitors Today", value: "1,284", delta: "+18.4%", icon: Users },
  { label: "Page Views", value: "4,962", delta: "+11.2%", icon: Eye },
  { label: "Avg. Time on Site", value: "4m 18s", delta: "+0.9m", icon: Clock3 },
  { label: "CTA Clicks", value: "316", delta: "+9.6%", icon: MousePointerClick },
];

const hourlyTraffic = [
  { hour: "6AM", visits: 42 },
  { hour: "8AM", visits: 88 },
  { hour: "10AM", visits: 132 },
  { hour: "12PM", visits: 176 },
  { hour: "2PM", visits: 148 },
  { hour: "4PM", visits: 194 },
  { hour: "6PM", visits: 216 },
  { hour: "8PM", visits: 168 },
];

const topPages = [
  { page: "Home", interest: "Hero + Story section", views: "2,140" },
  { page: "Gallery", interest: "Temple and festival photos", views: "1,322" },
  { page: "Contact", interest: "Phone, WhatsApp, and message form", views: "804" },
  { page: "Highlights", interest: "Public Awareness and school nostalgia", views: "696" },
];

const audienceSegments = [
  { label: "Mobile Users", value: "68%" },
  { label: "Returning Visitors", value: "41%" },
  { label: "Facebook Traffic", value: "52%" },
  { label: "Tamil Content Engagement", value: "73%" },
];

const recentActions = [
  "Most visitors today paused on the hero section before moving to Our Story.",
  "Public Awareness and temple-focused visuals are receiving the strongest engagement.",
  "Gallery visitors are spending longer on image-heavy sections than on text-only blocks.",
  "Contact intent is highest from mobile users who arrive from Facebook.",
];

export default function Analytics() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="sticky top-0 z-40 border-b border-black/6 bg-[rgba(247,244,238,0.86)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <div className="font-tamil text-xs text-[var(--brand-primary)]">உள் நிர்வாக பகுப்பு</div>
            <div className="font-display text-2xl font-black tracking-[-0.04em]">Admin Analytics Dashboard</div>
          </div>
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold shadow-[0_10px_24px_rgba(12,24,39,0.06)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-12">
        <section className="rounded-[2rem] border border-black/6 bg-[linear-gradient(135deg,#08101b,#152235)] p-8 text-white shadow-[0_26px_70px_rgba(8,16,27,0.22)] md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/8 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--brand-highlight)]">
                <Activity className="h-4 w-4" />
                Internal Dashboard
              </div>
              <h1 className="font-display text-4xl font-black leading-none tracking-[-0.05em] md:text-6xl">
                Full-page analysis for today&apos;s visitors.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
                This is a separate admin-style page designed for you to monitor visits, behavior, attention, and content interest at a glance.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/8 px-5 py-4 backdrop-blur-md">
              <div className="text-xs uppercase tracking-[0.18em] text-white/54">Report Date</div>
              <div className="mt-2 font-display text-2xl font-bold tracking-[-0.04em]">{today}</div>
              <div className="mt-2 text-sm text-white/56">Demo dashboard data until live tracking is connected</div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {overviewStats.map(({ label, value, delta, icon: Icon }) => (
            <article
              key={label}
              className="rounded-[1.7rem] border border-black/6 bg-white p-6 shadow-[0_20px_44px_rgba(12,24,39,0.06)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="rounded-full bg-[#edf8f2] px-3 py-1 text-xs font-semibold text-[#13824b]">{delta}</div>
              </div>
              <div className="mt-5 text-sm uppercase tracking-[0.16em] text-black/46">{label}</div>
              <div className="mt-2 font-display text-4xl font-black tracking-[-0.05em] text-[var(--foreground)]">{value}</div>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-[2rem] border border-black/6 bg-white p-7 shadow-[0_22px_50px_rgba(12,24,39,0.06)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-black/46">Hourly Traffic</div>
                <h2 className="mt-2 font-display text-3xl font-black tracking-[-0.05em]">When people visit most</h2>
              </div>
              <BarChart3 className="h-6 w-6 text-[var(--brand-primary)]" />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
              {hourlyTraffic.map((slot) => (
                <div key={slot.hour} className="flex flex-col items-center">
                  <div className="flex h-44 w-full items-end rounded-[1.3rem] bg-[var(--surface-soft)] p-2">
                    <div
                      className="w-full rounded-[1rem] bg-[linear-gradient(180deg,var(--brand-highlight),var(--brand-primary))]"
                      style={{ height: `${Math.max(20, slot.visits / 2)}px` }}
                    />
                  </div>
                  <div className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-black/46">{slot.hour}</div>
                  <div className="mt-1 text-sm font-bold text-[var(--foreground)]">{slot.visits}</div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-black/6 bg-white p-7 shadow-[0_22px_50px_rgba(12,24,39,0.06)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-black/46">Audience Snapshot</div>
                <h2 className="mt-2 font-display text-3xl font-black tracking-[-0.05em]">Who is engaging</h2>
              </div>
              <Globe className="h-6 w-6 text-[var(--brand-secondary)]" />
            </div>

            <div className="mt-7 space-y-4">
              {audienceSegments.map((segment) => (
                <div key={segment.label} className="rounded-[1.3rem] bg-[var(--surface-soft)] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-sm font-semibold text-[var(--foreground)]">{segment.label}</div>
                    <div className="font-display text-2xl font-black tracking-[-0.04em] text-[var(--brand-primary)]">
                      {segment.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-8 grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-[2rem] border border-black/6 bg-white p-7 shadow-[0_22px_50px_rgba(12,24,39,0.06)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-black/46">Content Interest</div>
                <h2 className="mt-2 font-display text-3xl font-black tracking-[-0.05em]">What they are looking at</h2>
              </div>
              <Eye className="h-6 w-6 text-[var(--brand-highlight)]" />
            </div>

            <div className="mt-7 space-y-4">
              {topPages.map((item) => (
                <div key={item.page} className="rounded-[1.3rem] border border-black/6 bg-[var(--surface-soft)] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.16em] text-black/42">{item.page}</div>
                      <div className="mt-2 text-lg font-bold text-[var(--foreground)]">{item.interest}</div>
                    </div>
                    <div className="font-display text-3xl font-black tracking-[-0.05em] text-[var(--brand-primary)]">
                      {item.views}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-black/6 bg-white p-7 shadow-[0_22px_50px_rgba(12,24,39,0.06)]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-black/46">Insights</div>
                <h2 className="mt-2 font-display text-3xl font-black tracking-[-0.05em]">What stands out today</h2>
              </div>
              <TrendingUp className="h-6 w-6 text-[var(--brand-accent)]" />
            </div>

            <div className="mt-7 space-y-4">
              {recentActions.map((item) => (
                <div key={item} className="rounded-[1.3rem] border border-black/6 bg-[linear-gradient(180deg,#fff,#faf7f2)] p-5">
                  <div className="flex gap-3">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--brand-highlight)]" />
                    <p className="text-sm leading-7 text-[var(--foreground)]/78">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
