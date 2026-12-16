import { useState, useEffect } from "react";
import { X } from "lucide-react";
import logoBlue from "./images/tgma-logo-coloured.png";
import useDocumentHead from "./useDocumentHead";

const photos = import.meta.glob("./images/cohort1/*.jpg", { eager: true, import: "default" });

const graduationPhotos = Object.entries(
  import.meta.glob("./images/graduation/*.jpg", { eager: true, import: "default" })
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);

// Photos shown double-width so the grid fills evenly (12 single + 2 double = 16 cells, 4 per row)
const wideGraduationIndexes = new Set([3, 11]);

const nameOverrides = { "damilola-busari-esq": "Damilola Busari, Esq." };

const alumni = Object.entries(photos)
  .map(([file, src]) => {
    const slug = file.split("/").pop().replace(".jpg", "");
    const name =
      nameOverrides[slug] ||
      slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    return { name, src };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export default function CohortOne() {
  useDocumentHead({
    title: "Cohort 1 Alumni | TGM Academy",
    description:
      "Meet the alumni of TGM Academy's first Talent Management Accelerator Programme cohort.",
    path: "/cohort-1",
  });

  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % graduationPhotos.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + graduationPhotos.length) % graduationPhotos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <main
      className="min-h-screen bg-[#F6F7FF] text-[#31356E] antialiased"
      style={{ fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
    >
      <header className="border-b border-[#363A97]/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <img src={logoBlue} alt="TGM Academy" className="h-11 w-auto" />
          </a>
          <a href="/" className="text-sm font-medium text-[#35394D] hover:text-[#363A97]">
            ← Back to home
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8 lg:py-20">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#EA4D25]">Cohort 1</p>
        <h1
          className="mt-3 text-4xl font-bold leading-tight tracking-[-0.02em] text-[#363A97] md:text-6xl"
          style={{ fontFamily: "Poppins, Inter, ui-sans-serif, system-ui" }}
        >
          Meet our alumni
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#35394D]">
          The talent managers who completed the first TGM Academy Talent Management Accelerator Programme.
        </p>

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {alumni.map((person) => (
            <li key={person.name} className="overflow-hidden rounded-3xl border border-[#363A97]/10 bg-white shadow-sm">
              <img
                src={person.src}
                alt={person.name}
                loading="lazy"
                width="1024"
                height="1280"
                className="aspect-[4/5] w-full object-cover"
              />
              <p className="px-4 py-3 text-sm font-semibold text-[#31356E] sm:text-base">{person.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#EA4D25]">Graduation</p>
        <h2
          className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-[#363A97] md:text-5xl"
          style={{ fontFamily: "Poppins, Inter, ui-sans-serif, system-ui" }}
        >
          Graduation ceremony
        </h2>
        <div className="mt-10 grid auto-rows-[320px] grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {graduationPhotos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              className={`block overflow-hidden rounded-3xl ${wideGraduationIndexes.has(i) ? "sm:col-span-2" : ""}`}
              aria-label={`Open graduation photo ${i + 1}`}
            >
              <img src={src} alt={`Cohort 1 graduation ceremony ${i + 1}`} loading="lazy" className="h-full w-full object-cover object-top transition hover:scale-[1.02]" />
            </button>
          ))}
        </div>
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Close"
            onClick={() => setActive(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={graduationPhotos[active]}
            alt={`Cohort 1 graduation ceremony ${active + 1}`}
            className="max-h-full max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
