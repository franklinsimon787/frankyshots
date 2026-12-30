// Dono documentary ke naam wale page (/documentaries/<slug>) ka shared layout.
// Saaf facts yahan hain taaki Google aur AI naam, saal, samay sahi padh sakein.
// Private screener link yahan kabhi nahi aata, sirf public trailer.

export type Film = {
  slug: string;
  title: string;
  year: number;
  runtime: string;
  durationIso: string;
  category: string;
  language: string;
  format: string;
  about: string[];
  facts: { label: string; value: string }[];
  trailerId: string;
  trailerUrl: string;
  poster: string;
  imdbUrl?: string;
};

export const EYES_IN_THE_WILD: Film = {
  slug: "eyes-in-the-wild",
  title: "Eyes in the Wild",
  year: 2025,
  runtime: "61 minutes (1:01:29)",
  durationIso: "PT1H1M29S",
  category: "Wildlife Documentary",
  language: "Hindi with English subtitles",
  format: "Full HD",
  about: [
    "Eyes in the Wild is a 61-minute wildlife documentary shot over five years in the Burhanpur and Nepanagar forest ranges of Madhya Pradesh, India.",
    "The film documents the birds, animals and forests of the region as they are — no stock footage, no CGI and no staged sequences. Every frame was filmed on location by Franklin Anthony Simon.",
    "Produced by Frankyshots Production, Nepanagar.",
  ],
  facts: [
    { label: "Director", value: "Franklin Anthony Simon" },
    { label: "Producer", value: "Stephen Anthony Simon" },
    { label: "Production", value: "Frankyshots Production, Nepanagar" },
    { label: "Year", value: "2025" },
    { label: "Runtime", value: "61 minutes (1:01:29)" },
    { label: "Language", value: "Hindi with English subtitles" },
    { label: "Format", value: "Full HD" },
    {
      label: "Filmed in",
      value: "Burhanpur and Nepanagar forest ranges, Madhya Pradesh, India",
    },
  ],
  trailerId: "n0uPmtHiCB4",
  trailerUrl: "https://youtu.be/n0uPmtHiCB4",
  poster: "/api/species/media/main-theatrical-1792416507332.jpg",
};

export const UNBEATABLE_CASTLE: Film = {
  slug: "the-unbeatable-castle-asirgarh",
  title: "The Unbeatable Castle: Asirgarh",
  year: 2026,
  runtime: "81 minutes (1:20:54)",
  durationIso: "PT1H20M54S",
  category: "Historical Documentary",
  language: "Hindi with English and Hindi subtitles",
  format: "Full HD 1080p",
  about: [
    "The Unbeatable Castle: Asirgarh is an 81-minute feature historical documentary on Asirgarh Fort in Burhanpur district, Madhya Pradesh — the historic Gateway to the Deccan.",
    "The film follows the fort through six centuries of history, from its origins under Asa Ahir through the Farooqi dynasty, the Mughal conquest under Akbar, Maratha administration and British occupation, examining its defensive architecture, water systems and military engineering.",
    "Produced by Frankyshots Production, Nepanagar.",
  ],
  facts: [
    { label: "Director", value: "Franklin Anthony Simon" },
    { label: "Producer", value: "Stephen Anthony Simon" },
    { label: "Editor", value: "Rohan Bhilavekar" },
    { label: "Research", value: "Pranshu Ahire" },
    { label: "Script", value: "Eric Anthony Simon" },
    { label: "Production", value: "Frankyshots Production, Nepanagar" },
    { label: "Year", value: "2026" },
    { label: "Runtime", value: "81 minutes (1:20:54)" },
    { label: "Language", value: "Hindi with English and Hindi subtitles" },
    { label: "Format", value: "Full HD 1080p" },
    {
      label: "Subject",
      value: "Asirgarh Fort, Burhanpur district, Madhya Pradesh, India",
    },
  ],
  trailerId: "pewBe7jpsJ4",
  trailerUrl: "https://youtu.be/pewBe7jpsJ4",
  poster: "/api/species/media/the-unbeatable-castle-2x3-poster-1792416634145.jpg",
  imdbUrl: "https://www.imdb.com/title/tt43728568/",
};

export default function FilmPage({ film }: { film: Film }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Movie",
    name: film.title,
    datePublished: String(film.year),
    duration: film.durationIso,
    genre: "Documentary",
    inLanguage: "hi",
    director: { "@type": "Person", name: "Franklin Anthony Simon" },
    producer: { "@type": "Person", name: "Stephen Anthony Simon" },
    productionCompany: {
      "@type": "Organization",
      name: "Frankyshots Production",
      url: "https://www.frankyshots.com",
    },
    url: `https://www.frankyshots.com/documentaries/${film.slug}`,
    trailer: { "@type": "VideoObject", name: `${film.title} trailer`, url: film.trailerUrl },
    ...(film.imdbUrl ? { sameAs: [film.imdbUrl] } : {}),
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-16 pt-36 md:px-10 md:pb-24">
        <div className="mx-auto grid w-full max-w-7xl items-end gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gray-400">
              {film.category} • {film.year}
            </p>
            <h1 className="mt-5 max-w-5xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
              {film.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              {film.about[0]}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={film.trailerUrl}
                target="_blank"
                rel="noreferrer"
                className="border border-white bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-black"
              >
                Watch Trailer
              </a>
              {film.imdbUrl && (
                <a
                  href={film.imdbUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white"
                >
                  IMDb
                </a>
              )}
            </div>
          </div>
          <div className="overflow-hidden border border-white/10 bg-neutral-950">
            <img src={film.poster} alt={`${film.title} poster`} className="w-full object-cover" />
          </div>
        </div>
      </section>

      {/* ABOUT + FACTS */}
      <section className="border-t border-white/10 px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.7fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">About The Film</p>
            <h2 className="mt-5 text-4xl font-bold md:text-5xl">
              {film.title} ({film.year})
            </h2>
            {film.about.map((para) => (
              <p key={para} className="mt-6 max-w-3xl text-lg leading-9 text-gray-400">
                {para}
              </p>
            ))}
          </div>
          <div className="border-l border-white/10 pl-8">
            <p className="text-xs uppercase tracking-[0.4em] text-gray-500">Film Information</p>
            <div className="mt-8 space-y-6">
              {film.facts.map((fact) => (
                <div key={fact.label} className="border-b border-white/10 pb-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-gray-600">{fact.label}</p>
                  <p className="mt-2 text-sm text-gray-300">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRAILER */}
      <section className="border-t border-white/10 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-500">Trailer</p>
          <div className="mt-8 aspect-video overflow-hidden border border-white/10 bg-neutral-950">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${film.trailerId}`}
              title={`${film.title} trailer`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <div className="font-semibold tracking-[0.2em] text-white">FRANKYSHOTS</div>
          <div>Wildlife • Conservation • Documentary</div>
        </div>
      </footer>
    </main>
  );
}
