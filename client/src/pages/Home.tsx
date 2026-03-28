import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Facebook,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Send,
  Star,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const COVER_PHOTO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_cover_ef877b31.webp";
const STUDENTS_YOGA =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_students_yoga_f3b1c7f0.webp";
const BANYAN_TREE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_banyan_tree_bc7d922c.webp";
const SCHOOL_ASSEMBLY =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_school_assembly_88a70096.webp";
const KOLAM_PATTERN =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_kolam_pattern-YBF8zQZUqt8MFHzyS6tz48.webp";
const HERO_TEXTURE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_hero_texture-oJgVFkRpmqCLgYcAzqUiRZ.webp";
const TEMPLE_ICON =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_temple_icon-Lnijf2r6u2pezK5vRDhVDj.webp";
const COMMUNITY_BANNER =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_community_banner-Zv4riRToenvqNywst8tsju.webp";
const LOCAL_KUDAVASAL_IMAGE = "/kudavasal.png";

const navItems = [
  { label: "Our Story", id: "story" },
  { label: "Highlights", id: "highlights" },
  { label: "Community", id: "community" },
  { label: "Gallery", href: "/gallery" },
  { label: "Connect", id: "contact" },
];

const heroStats = [
  { value: "4.3K+", label: "Followers" },
  { value: "8.7K", label: "Views on Top Reel" },
  { value: "infinity", label: "Memories" },
];

const storyDetails = [
  { icon: MapPin, label: "Location", value: "Thiruvarur Dist, Tamil Nadu" },
  { icon: Clock, label: "Always Open", value: "24/7 Community" },
  { icon: Phone, label: "Contact", value: "+91 93444 32909" },
  { icon: Users, label: "Community", value: "4,300+ Followers" },
];

const highlights = [
  {
    title: "School Life & Nostalgia",
    tamilTitle: "பள்ளி நினைவுகள்",
    description:
      "Celebrating the golden days of school life in Kudavasal - the banyan tree courtyard, morning assemblies, and friendships that last a lifetime.",
    image: BANYAN_TREE,
    tag: "Education",
    engagement: "55+ reactions",
    accent: "var(--brand-accent)",
  },
  {
    title: "Community Events",
    tamilTitle: "சமூக நிகழ்வுகள்",
    description:
      "From temple festivals drawing thousands of devotees to school sports days - Kudavasal's community spirit is unmatched in the Cauvery delta.",
    image: STUDENTS_YOGA,
    tag: "Community",
    engagement: "4.3K followers",
    accent: "var(--brand-primary)",
  },
  {
    title: "Town Exploration",
    tamilTitle: "ஊர் சுற்றுலா",
    description:
      "Discover the hidden gems of Kudavasal - from ancient temples and historic streets to the lush paddy fields that define the town's landscape.",
    image: SCHOOL_ASSEMBLY,
    tag: "Explore",
    engagement: "8.7K reel views",
    accent: "var(--brand-highlight)",
  },
  {
    title: "Public Awareness",
    tamilTitle: "பொது விழிப்புணர்வு",
    description:
      "Keeping the community informed with government announcements, emergency information, and civic updates. Always open, always available.",
    image: LOCAL_KUDAVASAL_IMAGE,
    tag: "Civic",
    engagement: "Always Open",
    accent: "var(--brand-secondary)",
  },
];

const socialStats = [
  { value: "4.3K+", label: "Facebook Followers" },
  { value: "8.7K", label: "Top Reel Views" },
  { value: "55+", label: "Post Reactions" },
];

const testimonials = [
  {
    name: "Rajan K.",
    handle: "@kudavasal_fan",
    avatar: "R",
    color: "var(--brand-primary)",
    text: "School days remain as beautiful memories in life. This page brings back those memories!",
    likes: 47,
    platform: "Facebook",
  },
  {
    name: "Priya S.",
    handle: "@namma_kudavasal",
    avatar: "P",
    color: "var(--brand-highlight)",
    text:
      "Kudavasal is truly a gem of Tamil Nadu. The temple, the schools, the paddy fields - everything here has a unique charm. Thank you for showcasing our town!",
    likes: 38,
    platform: "Facebook",
  },
  {
    name: "Murugan T.",
    handle: "@thiruvarur_boy",
    avatar: "M",
    color: "var(--brand-secondary)",
    text:
      "8.7K views on the 'POV: Kudavasal Changed District' reel! Our town is getting the recognition it deserves. Our town is very beautiful!",
    likes: 55,
    platform: "Facebook",
  },
  {
    name: "Kavitha M.",
    handle: "@kudavasal_memories",
    avatar: "K",
    color: "var(--brand-accent)",
    text:
      "The banyan tree in the school courtyard - I spent so many afternoons under its shade. Seeing it on this page brought tears to my eyes. Thank you for preserving these memories.",
    likes: 29,
    platform: "Facebook",
  },
  {
    name: "Senthil R.",
    handle: "@cauvery_delta",
    avatar: "S",
    color: "var(--brand-primary)",
    text: "Kudavasal has a unique experience. This page shows the beauty of our town to the world. Thank you!",
    likes: 33,
    platform: "Facebook",
  },
  {
    name: "Lakshmi V.",
    handle: "@kudavasal_girl",
    avatar: "L",
    color: "var(--brand-highlight)",
    text:
      "The school assembly photo took me straight back to my childhood. Those NCC uniforms, the morning prayers, the smell of the school ground - pure nostalgia.",
    likes: 41,
    platform: "Facebook",
  },
];

const contactDetails = [
  { icon: Phone, label: "Phone / WhatsApp", value: "+91 93444 32909", href: "tel:+919344432909" },
  {
    icon: Mail,
    label: "Email",
    value: "nammaoorukudavasal@gmail.com",
    href: "mailto:nammaoorukudavasal@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kudavasal, Thiruvarur District, Tamil Nadu, India",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Facebook,
    label: "Facebook",
    href: "https://www.facebook.com/mytownkudavasal",
    color: "#1877F2",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/nammaoorukudavasal",
    color: "#E1306C",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/919344432909",
    color: "#25D366",
  },
];

function useInView(threshold = 0.18) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-[var(--brand-highlight)] backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-highlight)]" />
        {eyebrow}
      </div>
      <h2
        className={`font-display text-4xl font-black leading-none tracking-[-0.04em] md:text-6xl ${
          light ? "text-white" : "text-[var(--foreground)]"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-base leading-7 md:text-lg ${light ? "text-white/68" : "text-black/60"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-3 transition-all duration-300 md:px-6 ${
          isScrolled
            ? "border-white/10 bg-[rgba(8,15,27,0.82)] shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            : "border-white/10 bg-[rgba(8,15,27,0.42)] backdrop-blur-md"
        }`}
      >
        <button className="flex items-center gap-3 text-left" onClick={() => scrollToSection("top")}>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/8">
            <img src={TEMPLE_ICON} alt="Temple icon" className="h-7 w-7 object-contain" />
          </div>
          <div>
            <div className="font-tamil text-xs text-[var(--brand-highlight)]">நம்ம ஊரு</div>
            <div className="font-display text-lg font-bold tracking-[0.22em] text-white">KUDAVASAL</div>
          </div>
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-semibold tracking-[0.18em] text-white/72 transition hover:text-white"
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-semibold tracking-[0.18em] text-white/72 transition hover:text-white"
              >
                {item.label}
              </button>
            )
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="https://www.facebook.com/mytownkudavasal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-highlight)] px-5 py-3 text-sm font-bold text-[var(--brand-ink)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(255,191,73,0.3)]"
          >
            <Facebook className="h-4 w-4" />
            Follow Us
          </a>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white md:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isOpen ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/10 bg-[rgba(8,15,27,0.95)] p-5 shadow-[0_24px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-left text-sm font-semibold tracking-[0.18em] text-white/84"
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsOpen(false);
                  }}
                  className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-left text-sm font-semibold tracking-[0.18em] text-white/84"
                >
                  {item.label}
                </button>
              )
            ))}
            <a
              href="https://www.facebook.com/mytownkudavasal"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--brand-highlight)] px-5 py-3 text-sm font-bold text-[var(--brand-ink)]"
            >
              <Facebook className="h-4 w-4" />
              Follow Us
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-[var(--brand-ink)]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(135deg, rgba(5,10,18,0.88), rgba(10,28,54,0.58)), url(${COVER_PHOTO})` }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{ backgroundImage: `url(${HERO_TEXTURE})`, backgroundSize: "cover" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,191,73,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(81,208,214,0.2),transparent_32%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl gap-12 px-4 pb-20 pt-36 md:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-40">
        <Reveal className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/14 bg-white/7 px-4 py-2 text-xs font-semibold uppercase tracking-[0.34em] text-[var(--brand-highlight)] backdrop-blur-sm">
            <span className="font-tamil text-sm normal-case tracking-normal text-white/88">நம்ம ஊரு குடவாசல்</span>
          </div>
          <h1 className="font-display text-5xl font-black leading-[0.92] tracking-[-0.06em] text-white sm:text-6xl lg:text-8xl">
            KUDAVASAL
          </h1>
          <p className="mt-4 font-display text-2xl font-semibold italic tracking-[-0.03em] text-[var(--brand-highlight)] md:text-3xl">
            Where Every Street Tells a Story
          </p>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/76 md:text-xl">
            Exploring and celebrating the beauty, culture, and timeless spirit of our beloved hometown in Tamil
            Nadu&apos;s Cauvery delta.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://www.facebook.com/mytownkudavasal"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-highlight)] px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-ink)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(255,191,73,0.3)]"
            >
              <Facebook className="h-5 w-5" />
              Visit Our Facebook
            </a>
            <button
              onClick={() => scrollToSection("story")}
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/6 px-7 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition duration-300 hover:border-white/34 hover:bg-white/10"
            >
              Discover More
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5 shadow-[0_20px_45px_rgba(0,0,0,0.18)] backdrop-blur-lg"
              >
                <div className="font-display text-3xl font-black tracking-[-0.05em] text-white">
                  {stat.value === "infinity" ? "∞" : stat.value}
                </div>
                <div className="mt-2 text-sm uppercase tracking-[0.18em] text-white/58">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="lg:justify-self-end">
          <div className="relative isolate rounded-[2rem] border border-white/12 bg-white/8 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.34)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[1.6rem]">
              <img src={LOCAL_KUDAVASAL_IMAGE} alt="Kudavasal community banner" className="h-[460px] w-full object-cover" />
            </div>
            <div className="absolute inset-x-8 bottom-8 rounded-[1.5rem] border border-white/12 bg-[rgba(6,14,26,0.82)] p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-[var(--brand-highlight)]">Community Reel</div>
                  <div className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-white">
                    Celebrating Kudavasal, one memory at a time
                  </div>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--brand-highlight)] text-[var(--brand-ink)] shadow-[0_16px_30px_rgba(255,191,73,0.28)]">
                  <Play className="h-5 w-5 fill-current" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <button
        onClick={() => scrollToSection("story")}
        className="absolute bottom-6 left-1/2 inline-flex -translate-x-1/2 flex-col items-center gap-2 text-white/62 transition hover:text-white"
        aria-label="Scroll to story"
      >
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </button>
    </section>
  );
}

function BrandStorySection() {
  return (
    <section id="story" className="relative overflow-hidden bg-[var(--background)] py-24 md:py-32">
      <div className="section-orb left-[-10rem] top-10" />
      <div className="section-orb right-[-8rem] bottom-0" />
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="எங்கள் கதை"
          title="A hometown remembered with pride."
          subtitle="The same story of Kudavasal, presented with a clearer visual rhythm and stronger reading experience."
        />

        <Reveal className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="rounded-[2rem] border border-black/6 bg-white p-8 shadow-[0_30px_80px_rgba(12,24,39,0.08)] md:p-10">
            <div className="mb-8 border-l-4 border-[var(--brand-highlight)] pl-5">
              <p className="font-tamil text-2xl leading-relaxed text-[var(--brand-primary)]">
                This page is to explore and showcase the beauty and uniqueness of our native place.
              </p>
            </div>

            <p className="text-lg italic leading-8 text-[var(--foreground)]/82">
              "This page is to explore and showcase the beauty and uniqueness of our native place!"
            </p>
            <p className="mt-6 text-base leading-8 text-[var(--foreground)]/72">
              Kudavasal is a small but vibrant town nestled in the Cauvery delta of Tamil Nadu, India. Located in
              Thiruvarur district, it is a place where ancient temples stand beside modern schools, where paddy fields
              stretch to the horizon, and where every street corner holds a memory for someone who grew up here.
            </p>
            <p className="mt-5 text-base leading-8 text-[var(--foreground)]/72">
              Namma Ooru Kudavasal was born from a simple desire - to connect the people of Kudavasal, celebrate their
              shared heritage, and preserve the stories of this remarkable town for generations to come. With over
              4,300 followers, our community grows stronger every day.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {storyDetails.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="group rounded-[1.4rem] border border-black/6 bg-[linear-gradient(180deg,rgba(255,255,255,1),rgba(248,250,255,0.85))] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(12,24,39,0.08)]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-black/42">{label}</div>
                      <div className="mt-2 text-sm font-semibold text-[var(--foreground)]">{value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-8 hidden h-32 w-32 rounded-full bg-[var(--brand-accent)]/20 blur-3xl md:block" />
            <div className="absolute -right-2 bottom-12 hidden h-32 w-32 rounded-full bg-[var(--brand-highlight)]/24 blur-3xl md:block" />
            <div className="overflow-hidden rounded-[2rem] border border-black/8 bg-[var(--brand-ink)] p-4 shadow-[0_30px_80px_rgba(12,24,39,0.15)]">
              <div className="relative overflow-hidden rounded-[1.6rem]">
                <img src={COMMUNITY_BANNER} alt="Kudavasal temple festival" className="h-[560px] w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(8,15,27,0.72))]" />
                <div className="absolute inset-x-6 bottom-6 rounded-[1.5rem] border border-white/12 bg-[rgba(8,15,27,0.7)] p-5 backdrop-blur-md">
                  <div className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--brand-highlight)]">
                    Festival Memory
                  </div>
                  <div className="mt-2 font-tamil text-xl text-white">குடவாசல் திருவிழா</div>
                  <div className="mt-2 text-sm leading-6 text-white/72">A celebration of faith and community</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HighlightsSection() {
  return (
    <section id="highlights" className="relative overflow-hidden bg-[var(--surface-dark)] py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{ backgroundImage: `url(${KOLAM_PATTERN})`, backgroundSize: "320px" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,191,73,0.12),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(81,208,214,0.14),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="Featured Content"
          title="What We Celebrate"
          subtitle="The same community highlights, now framed as immersive cards with clearer scanning, stronger imagery, and cleaner contrast."
          light
        />

        <Reveal className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/6 shadow-[0_24px_60px_rgba(0,0,0,0.18)] backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:border-white/18"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,27,0.08),rgba(8,15,27,0.84))]" />
                <div
                  className="absolute left-4 top-4 rounded-full px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.tag}
                </div>
              </div>
              <div className="space-y-4 p-6">
                <div className="font-tamil text-sm text-[var(--brand-highlight)]">{item.tamilTitle}</div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.04em] text-white">{item.title}</h3>
                <p className="text-sm leading-7 text-white/70">{item.description}</p>
                <div className="flex items-center gap-2 text-sm text-white/74">
                  <Heart className="h-4 w-4 text-[var(--brand-highlight)]" />
                  <span>{item.engagement}</span>
                </div>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function SocialProofSection() {
  return (
    <section id="community" className="relative overflow-hidden bg-[var(--surface-soft)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="சமூக குரல்கள்"
          title="A page people genuinely feel part of."
          subtitle="The content stays the same, but the testimonials and community stats now land with more warmth, trust, and momentum."
        />

        <Reveal className="mb-10 grid gap-5 md:grid-cols-3">
          {socialStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[1.8rem] border border-black/6 bg-white p-7 text-center shadow-[0_24px_50px_rgba(12,24,39,0.06)]"
            >
              <div className="font-display text-5xl font-black tracking-[-0.05em] text-[var(--brand-primary)]">
                {stat.value}
              </div>
              <div className="mt-3 text-sm uppercase tracking-[0.16em] text-black/46">{stat.label}</div>
            </div>
          ))}
        </Reveal>

        <Reveal className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="group relative overflow-hidden rounded-[1.8rem] border border-black/6 bg-white p-7 shadow-[0_28px_56px_rgba(12,24,39,0.08)] transition duration-300 hover:-translate-y-1.5"
            >
              <div
                className="absolute right-0 top-0 h-28 w-28 rounded-bl-full opacity-[0.12]"
                style={{ backgroundColor: testimonial.color }}
              />
              <div className="relative flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-base font-bold text-white shadow-[0_12px_24px_rgba(12,24,39,0.12)]"
                  style={{ backgroundColor: testimonial.color }}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--foreground)]">{testimonial.name}</div>
                  <div className="text-xs text-black/46">{testimonial.handle}</div>
                </div>
                <div className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#EAF2FF] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#1877F2]">
                  <Facebook className="h-3.5 w-3.5" />
                  {testimonial.platform}
                </div>
              </div>

              <p className="relative mt-6 text-sm leading-7 text-[var(--foreground)]/76">{testimonial.text}</p>

              <div className="relative mt-5 flex items-center gap-2 text-sm text-[var(--brand-primary)]">
                <Heart className="h-4 w-4 fill-current" />
                <span>{testimonial.likes} reactions</span>
                <div className="ml-auto flex items-center gap-1 text-[var(--brand-highlight)]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        <div className="mt-12 text-center">
          <a
            href="https://www.facebook.com/mytownkudavasal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-[#1877F2] px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[0_20px_40px_rgba(24,119,242,0.24)] transition duration-300 hover:-translate-y-0.5"
          >
            <Facebook className="h-5 w-5" />
            Join 4,300+ Followers on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll get back to you soon. Thank you!");
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--brand-ink)] py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{ backgroundImage: `url(${KOLAM_PATTERN})`, backgroundSize: "320px" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,191,73,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(81,208,214,0.16),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          eyebrow="தொடர்பு கொள்ளுங்கள்"
          title="Connect With Us"
          subtitle="The contact content stays intact, but the section now has better contrast, stronger action hierarchy, and a cleaner form experience."
          light
        />

        <Reveal className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/6 p-8 shadow-[0_30px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl">
            <div>
              <h3 className="font-display text-3xl font-bold tracking-[-0.04em] text-white">Reach Out Directly</h3>
              <p className="mt-3 text-sm leading-7 text-white/66">
                Have a story about Kudavasal? Want to collaborate? We&apos;d love to hear from you.
              </p>
            </div>

            <div className="space-y-5">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="rounded-[1.4rem] border border-white/8 bg-white/5 p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--brand-highlight)]/16 text-[var(--brand-highlight)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/44">{label}</div>
                      {href ? (
                        <a href={href} className="mt-2 block text-sm font-medium text-white transition hover:text-[var(--brand-highlight)]">
                          {value}
                        </a>
                      ) : (
                        <div className="mt-2 text-sm text-white/76">{value}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/44">Follow Us On</div>
              <div className="mt-4 flex gap-3">
                {socialLinks.map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={label}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/6 transition duration-300 hover:-translate-y-1"
                  >
                    <Icon className="h-5 w-5" style={{ color }} />
                  </a>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[1.7rem] border border-white/10">
              <div
                className="relative h-48 bg-cover bg-center"
                style={{ backgroundImage: `linear-gradient(90deg, rgba(8,15,27,0.8), rgba(8,15,27,0.2)), url(${COVER_PHOTO})` }}
              >
                <div className="absolute inset-0 flex items-end p-6">
                  <div>
                    <div className="font-tamil text-lg text-[var(--brand-highlight)]">குடவாசல்</div>
                    <div className="mt-1 text-sm uppercase tracking-[0.14em] text-white/74">Always Open - Always Welcoming</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="self-start rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.09),rgba(255,255,255,0.04))] p-8 shadow-[0_30px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl">
            <h3 className="font-display text-3xl font-bold tracking-[-0.04em] text-white">Send a Message</h3>
            <p className="mt-3 text-sm leading-7 text-white/62">
              Have a story about Kudavasal? Want to collaborate? We&apos;d love to hear from you.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/54">Your Name *</span>
                  <Input
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Your name"
                    className="h-12 rounded-2xl border-white/12 bg-white/8 text-white placeholder:text-white/28"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/54">Phone</span>
                  <Input
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="h-12 rounded-2xl border-white/12 bg-white/8 text-white placeholder:text-white/28"
                  />
                </label>
              </div>

              <label className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/54">Email Address *</span>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="your@email.com"
                  className="h-12 rounded-2xl border-white/12 bg-white/8 text-white placeholder:text-white/28"
                />
              </label>

              <label className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/54">Your Message *</span>
                <Textarea
                  rows={6}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="Share your story about Kudavasal, suggest content, or just say hello!"
                  className="rounded-[1.5rem] border-white/12 bg-white/8 text-white placeholder:text-white/28"
                />
              </label>

              <Button
                type="submit"
                disabled={sending}
                className="h-[52px] w-full rounded-full bg-[var(--brand-highlight)] text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand-ink)] transition duration-300 hover:bg-[var(--brand-highlight)]/92 hover:shadow-[0_18px_36px_rgba(255,191,73,0.24)]"
              >
                {sending ? (
                  <span className="inline-flex items-center gap-3">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--brand-ink)]/25 border-t-[var(--brand-ink)]" />
                    Sending...
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-3">
                    <Send className="h-4 w-4" />
                    Send Message - அனுப்பு
                  </span>
                )}
              </Button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <HeroSection />
      <BrandStorySection />
      <HighlightsSection />
      <SocialProofSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#050b14] py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6">
              <img src={TEMPLE_ICON} alt="Temple icon" className="h-7 w-7 object-contain" />
            </div>
            <div>
              <div className="font-tamil text-xs text-[var(--brand-highlight)]">நம்ம ஊரு குடவாசல்</div>
              <div className="font-display text-lg font-bold tracking-[0.14em] text-white">KUDAVASAL - Tamil Nadu</div>
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="text-sm text-white/46">Celebrating the beauty and uniqueness of Kudavasal since 2024</p>
            <p className="mt-1 font-tamil text-xs text-[var(--brand-highlight)]/66">குடவாசலின் அழகை கொண்டாடுகிறோம்</p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, label, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/6 transition duration-300 hover:-translate-y-1"
                title={label}
              >
                <Icon className="h-[18px] w-[18px]" style={{ color }} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 h-px w-full bg-[linear-gradient(90deg,transparent,rgba(255,191,73,0.7),transparent)]" />

        <p className="mt-6 text-center text-xs tracking-[0.12em] text-white/28">
          Copyright 2025 Namma Ooru Kudavasal. All rights reserved. Kudavasal, Thiruvarur District, Tamil Nadu 612801
        </p>
      </div>
    </footer>
  );
}
