import type { Metadata } from "next";
import FilmPage, { UNBEATABLE_CASTLE } from "../film-page";

export const metadata: Metadata = {
  title:
    "The Unbeatable Castle: Asirgarh (2026) — Historical Documentary | Frankyshots Production",
  description:
    "The Unbeatable Castle: Asirgarh (2026) is an 81-minute feature historical documentary on Asirgarh Fort, Burhanpur district, Madhya Pradesh, India. Hindi with English and Hindi subtitles. Produced by Frankyshots Production.",
  alternates: {
    canonical:
      "https://www.frankyshots.com/documentaries/the-unbeatable-castle-asirgarh",
  },
  openGraph: {
    title:
      "The Unbeatable Castle: Asirgarh (2026) — Historical Documentary | Frankyshots Production",
    description:
      "81-minute historical documentary on Asirgarh Fort, the Gateway to the Deccan. Director: Franklin Anthony Simon.",
    url: "https://www.frankyshots.com/documentaries/the-unbeatable-castle-asirgarh",
    type: "video.movie",
  },
};

export default function UnbeatableCastlePage() {
  return <FilmPage film={UNBEATABLE_CASTLE} />;
}
