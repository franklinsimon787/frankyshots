import type { Metadata } from "next";
import FilmPage, { EYES_IN_THE_WILD } from "../film-page";

export const metadata: Metadata = {
  title:
    "Eyes in the Wild (2025) — Wildlife Documentary from Burhanpur, Madhya Pradesh | Frankyshots Production",
  description:
    "Eyes in the Wild (2025) is a 61-minute wildlife documentary by Franklin Anthony Simon, shot over five years in the Burhanpur and Nepanagar forest ranges of Madhya Pradesh, India. Hindi with English subtitles. Produced by Frankyshots Production.",
  alternates: {
    canonical: "https://www.frankyshots.com/documentaries/eyes-in-the-wild",
  },
  openGraph: {
    title: "Eyes in the Wild (2025) — Wildlife Documentary | Frankyshots Production",
    description:
      "61-minute wildlife documentary from Burhanpur and Nepanagar forests, Madhya Pradesh. Director: Franklin Anthony Simon.",
    url: "https://www.frankyshots.com/documentaries/eyes-in-the-wild",
    type: "video.movie",
  },
};

export default function EyesInTheWildPage() {
  return <FilmPage film={EYES_IN_THE_WILD} />;
}
