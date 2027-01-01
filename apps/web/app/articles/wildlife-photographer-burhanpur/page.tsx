import type { Metadata } from "next";

// Hafte ka article (1 Jan 2027): "wildlife photographer Burhanpur" khoj ke liye.
// Saaf facts, dono film page ke internal link. Private screener yahan kabhi nahi.

const ARTICLE_URL =
  "https://www.frankyshots.com/articles/wildlife-photographer-burhanpur";

export const metadata: Metadata = {
  title:
    "Wildlife Photographer in Burhanpur: Documenting the Forests of Nepanagar | Frankyshots Production",
  description:
    "Franklin Anthony Simon is a wildlife photographer from Nepanagar, Burhanpur district, Madhya Pradesh, documenting the birds, animals, snakes and fish of the region through Frankyshots Production.",
  alternates: { canonical: ARTICLE_URL },
  openGraph: {
    title:
      "Wildlife Photographer in Burhanpur: Documenting the Forests of Nepanagar",
    description:
      "Franklin Anthony Simon, wildlife photographer from Nepanagar, Burhanpur district, documenting the region's birds, animals, snakes and fish through Frankyshots Production.",
    url: ARTICLE_URL,
    type: "article",
  },
};

export default function WildlifePhotographerBurhanpurPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "Wildlife Photographer in Burhanpur: Documenting the Forests of Nepanagar",
    description:
      "Franklin Anthony Simon is a wildlife photographer from Nepanagar, Burhanpur district, Madhya Pradesh, documenting the birds, animals, snakes and fish of the region through Frankyshots Production.",
    datePublished: "2027-01-01",
    author: {
      "@type": "Person",
      name: "Franklin Anthony Simon",
      jobTitle: "Wildlife Photographer",
      url: "https://www.frankyshots.com/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Frankyshots Production",
      url: "https://www.frankyshots.com",
    },
    mainEntityOfPage: ARTICLE_URL,
    about: [
      "Wildlife photography in Burhanpur district",
      "Wildlife of Burhanpur District",
      "Nepanagar forests",
    ],
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="px-6 pb-10 pt-36 md:px-10">
        <div className="mx-auto w-full max-w-4xl">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-400">
            Frankyshots Production • Burhanpur, Madhya Pradesh
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
            Wildlife Photographer in Burhanpur: Documenting the Forests of
            Nepanagar
          </h1>
          <p className="mt-6 text-sm text-gray-500">
            By Franklin Anthony Simon, wildlife photographer, Nepanagar,
            Burhanpur district
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-10">
        <div className="mx-auto w-full max-w-4xl space-y-7 text-lg leading-9 text-gray-300">
          <p>
            Burhanpur district in Madhya Pradesh is not the first name that
            comes to mind for wildlife photography in India. That is exactly
            why Franklin Anthony Simon, a wildlife photographer based in
            Nepanagar, Burhanpur district, has spent years documenting it —
            one species, one forest walk at a time.
          </p>

          <h2 className="pt-4 text-3xl font-bold text-white">
            A district full of life
          </h2>
          <p>
            The forests and water bodies around Nepanagar and Burhanpur are
            home to a rich variety of birds, animals, snakes, fish and
            insects. Franklin&apos;s photographs record this diversity from
            the ground: early mornings and late evenings in the jungle, camera
            in hand, waiting for the moment a bird lands or an animal steps
            into the light.
          </p>
          <p>
            His work with the forest division produced &quot;Wildlife of
            Burhanpur District&quot;, a magazine featuring his own photographs
            of the district&apos;s birds, animals, insects and snakes.
          </p>

          <h2 className="pt-4 text-3xl font-bold text-white">
            From photographs to documentaries
          </h2>
          <p>
            Through his production house, Frankyshots Production, Franklin has
            turned this documentation into films. &quot;Eyes in the
            Wild&quot; (2025) is a wildlife documentary shot over five years in
            Burhanpur and Nepanagar. &quot;The Unbeatable Castle:
            Asirgarh&quot; (2026) tells the story of the historic Asirgarh fort
            near Burhanpur.
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <a
                href="/documentaries/eyes-in-the-wild"
                className="text-white underline underline-offset-4"
              >
                Eyes in the Wild (2025) — wildlife documentary
              </a>
            </li>
            <li>
              <a
                href="/documentaries/the-unbeatable-castle-asirgarh"
                className="text-white underline underline-offset-4"
              >
                The Unbeatable Castle: Asirgarh (2026) — historical
                documentary
              </a>
            </li>
          </ul>

          <h2 className="pt-4 text-3xl font-bold text-white">
            Explore Burhanpur&apos;s wildlife
          </h2>
          <p>
            The Frankyshots website carries a growing{" "}
            <a
              href="/wildlife"
              className="text-white underline underline-offset-4"
            >
              wildlife archive of species photographed in the region
            </a>{" "}
            — animals, birds, snakes and fish, each with its own page. New
            species are added regularly as documentation continues.
          </p>
          <p>
            Wildlife photography from a small district may not make national
            headlines every day, but every photograph is a record: proof of
            what lives here, and a reason to protect it.
          </p>
        </div>
      </section>
    </main>
  );
}
