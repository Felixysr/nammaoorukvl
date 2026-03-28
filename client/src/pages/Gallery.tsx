import { useState } from "react";
import { ArrowLeft, Camera, Download, Grid2x2, Images, MapPin, X } from "lucide-react";

const LOCAL_KUDAVASAL_IMAGE = "/kudavasal.png";
const COVER_PHOTO =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_cover_ef877b31.webp";
const STUDENTS_YOGA =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_students_yoga_f3b1c7f0.webp";
const BANYAN_TREE =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_banyan_tree_bc7d922c.webp";
const SCHOOL_ASSEMBLY =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_school_assembly_88a70096.webp";
const COMMUNITY_BANNER =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663487981467/3uf2sKNAYxYrjXybNcoj4x/kudavasal_community_banner-Zv4riRToenvqNywst8tsju.webp";

const galleryImages = [
  {
    src: LOCAL_KUDAVASAL_IMAGE,
    title: "Temple Festival View",
    tamil: "குடவாசல் திருவிழா",
    size: "lg:col-span-2 lg:row-span-2",
  },
  {
    src: COVER_PHOTO,
    title: "Town Cover View",
    tamil: "ஊரின் அழகு",
    size: "",
  },
  {
    src: BANYAN_TREE,
    title: "School Memories",
    tamil: "பள்ளி நினைவுகள்",
    size: "",
  },
  {
    src: STUDENTS_YOGA,
    title: "Community Spirit",
    tamil: "சமூக நிகழ்வுகள்",
    size: "",
  },
  {
    src: SCHOOL_ASSEMBLY,
    title: "Town Exploration",
    tamil: "ஊர் சுற்றுலா",
    size: "",
  },
  {
    src: COMMUNITY_BANNER,
    title: "Shared Heritage",
    tamil: "நம்ம ஊரு குடவாசல்",
    size: "lg:col-span-2",
  },
  
  
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[number] | null>(null);

  return (
    <div className="min-h-screen bg-[var(--brand-ink)] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(8,16,27,0.82)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <div>
            <div className="font-tamil text-xs text-[var(--brand-highlight)]">புகைப்பட தொகுப்பு</div>
            <div className="font-display text-2xl font-bold tracking-[-0.04em]">Kudavasal Gallery</div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4" />
              Back Home
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{ backgroundImage: `linear-gradient(135deg, rgba(8,16,27,0.88), rgba(8,16,27,0.62)), url(${LOCAL_KUDAVASAL_IMAGE})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-24">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[var(--brand-highlight)]">
              <Camera className="h-4 w-4" />
              Photo Gallery
            </div>
            <h1 className="font-display text-5xl font-black leading-[0.95] tracking-[-0.06em] text-white md:text-7xl">
              Kudavasal through memory, color, and crowd.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
              A dedicated gallery page for the moments, places, and emotions that make Kudavasal feel deeply familiar.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Images, label: "Gallery Photos", value: "24+" },
                { icon: Grid2x2, label: "Collections", value: "06" },
                { icon: MapPin, label: "Kudavasal", value: "Always Here" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-[1.5rem] border border-white/10 bg-white/8 p-5 backdrop-blur-lg">
                  <Icon className="h-5 w-5 text-[var(--brand-highlight)]" />
                  <div className="mt-4 font-display text-3xl font-black tracking-[-0.05em]">{value}</div>
                  <div className="mt-2 text-sm uppercase tracking-[0.16em] text-white/56">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-tamil text-sm text-[var(--brand-highlight)]">நம்ம ஊரின் காட்சிகள்</div>
            <h2 className="font-display text-4xl font-black tracking-[-0.05em]">Featured photo wall</h2>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-white/64">
            This page is built as a separate destination for visitors who want to browse Kudavasal visually, without changing your main homepage structure.
          </p>
        </div>

        <div className="grid auto-rows-[240px] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {galleryImages.map((image) => (
            <button
              key={`${image.title}-${image.src}`}
              type="button"
              onClick={() => setSelectedImage(image)}
              className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 text-left shadow-[0_24px_60px_rgba(0,0,0,0.2)] ${image.size}`}
            >
              <img
                src={image.src}
                alt={image.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,27,0.06),rgba(8,16,27,0.86))]" />
              <div className="absolute right-4 top-4 rounded-full border border-white/12 bg-[rgba(8,16,27,0.72)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/82 opacity-0 transition group-hover:opacity-100">
                View
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="font-tamil text-sm text-[var(--brand-highlight)]">{image.tamil}</div>
                <div className="mt-2 font-display text-2xl font-bold tracking-[-0.04em] text-white">{image.title}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {selectedImage ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(3,8,14,0.9)] p-4 backdrop-blur-md">
          <div className="absolute inset-0" onClick={() => setSelectedImage(null)} aria-hidden="true" />

          <div className="relative z-10 w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[rgba(8,16,27,0.96)] shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-6">
              <div>
                <div className="font-tamil text-sm text-[var(--brand-highlight)]">{selectedImage.tamil}</div>
                <div className="mt-1 font-display text-2xl font-bold tracking-[-0.04em] text-white">
                  {selectedImage.title}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={selectedImage.src}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-highlight)] px-4 py-2 text-sm font-bold text-[var(--brand-ink)] transition hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white"
                  aria-label="Close image preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="max-h-[80vh] overflow-auto p-4 md:p-6">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="mx-auto max-h-[72vh] w-full rounded-[1.5rem] object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
