import bergenHomeFall2026 from "@/assets/press/bergen-home-fall-2026.webp";
import bergenHomeSpring2026 from "@/assets/press/bergen-home-spring-2026.webp";
import bergenJune2022 from "@/assets/press/bergen-june-2022.webp";
import bergenJune2025 from "@/assets/press/bergen-june-2025.webp";
import morrisEssexFall2026 from "@/assets/press/morris-essex-home-fall-2026.webp";
import morrisEssexSpring2026 from "@/assets/press/morris-essex-home-spring-2026.webp";
import njHomeJune2024 from "@/assets/press/nj-home-june-july-2024.webp";

export type Achievement = {
  id: string;
  image: string;
  title: string;
  publication: string;
  year?: string;
};

// Approved award artwork and magazine covers, newest first. Only SJ's own
// covers and issues that feature SJ's work belong here — covers that show
// another company's project must not be presented as SJ awards or press.
export const achievements: Achievement[] = [
  {
    id: "bergen-home-fall-2026",
    image: bergenHomeFall2026,
    title: "Bergen Home",
    publication: "Fall 2026 cover",
    year: "2026",
  },
  {
    id: "morris-essex-home-fall-2026",
    image: morrisEssexFall2026,
    title: "Morris & Essex Home",
    publication: "Fall 2026 cover",
    year: "2026",
  },
  {
    id: "bergen-home-spring-2026",
    image: bergenHomeSpring2026,
    title: "Bergen Home",
    publication: "Spring 2026 cover",
    year: "2026",
  },
  {
    id: "morris-essex-home-spring-2026",
    image: morrisEssexSpring2026,
    title: "Morris & Essex Home",
    publication: "Spring 2026 cover",
    year: "2026",
  },
  {
    id: "bergen-june-2025",
    image: bergenJune2025,
    title: "Bergen Magazine",
    publication: "The Summer Issue · June 2025",
    year: "2025",
  },
  {
    id: "nj-home-june-july-2024",
    image: njHomeJune2024,
    title: "NJ Home",
    publication: "June/July 2024 · Kinnelon feature",
    year: "2024",
  },
  {
    id: "bergen-june-2022",
    image: bergenJune2022,
    title: "Bergen Magazine",
    publication: "The Outdoors Issue · June 2022",
    year: "2022",
  },
];
