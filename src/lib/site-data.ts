export const services = [
  {
    slug: "pools-patios",
    title: "Pools & Patios",
    text: "Elite gunite swimming pool construction with surrounding stone, pavers and masonry built to last decades.",
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    text: "Planting plans that turn hard space into a living environment — layered, seasonal and low maintenance.",
  },
  {
    slug: "excavating",
    title: "Excavating",
    text: "Expert grading for pools, patios and trenches, plus stump and site removal.",
  },
  {
    slug: "draining",
    title: "Draining",
    text: "Water managed properly — French drains, dry wells and drainage systems for residential and commercial sites.",
  },
  {
    slug: "steps-walls",
    title: "Steps & Walls",
    text: "Retaining walls, stone steps and terracing engineered for grade, drainage and permanence.",
  },
  {
    slug: "outdoor-kitchens",
    title: "Outdoor Kitchens",
    text: "Full outdoor culinary environments: stone counters, built-in grills, pizza ovens and covered bars.",
  },
  {
    slug: "walkways-driveways",
    title: "Walkways & Driveways",
    text: "Paver and natural stone approaches designed in proportion to the architecture of the home.",
  },
  {
    slug: "snow-plowing",
    title: "Snow Plowing",
    text: "Reliable seasonal snow removal for residential and commercial properties across our service area.",
  },
  {
    slug: "3d-design",
    title: "3D Design",
    text: "Photoreal renderings and walkthroughs so every decision is made before the first cut of soil.",
  },
];

// Real client projects. `slug` maps to the folder of compressed photos in
// src/assets/projects/<slug>/ (via getProjectImages in lib/project-images.ts).
//
// - `scope` is the " · " separated list of highlights; `description` is the
//   paragraph shown on the project page.
// - `credit` is the photographer credit shown on the project page. Leave it
//   out when the credit isn't known yet.
// - `place` is still generic ("New Jersey") where the town hasn't been
//   confirmed — swap the town in once you have it. Street numbers are left out
//   on purpose, for client privacy.
// - `year` is the real shoot year. The newest project comes first: the Home
//   page shows the first five.
const JIMI_SMITH = "Jimi Smith Photography Group";

export type Project = {
  slug: string;
  title: string;
  place: string;
  year: number;
  scope: string;
  description: string;
  credit?: string;
};

export const projects: Project[] = [
  {
    // DRAFT: title and copy still need the client's approval (the Website
    // Reviews doc left them blank). Photographer credit is unknown too.
    slug: "old-tappan",
    title: "The Fire & Water Garden",
    place: "Old Tappan, NJ",
    year: 2026,
    scope:
      "Long pool with sun shelf & raised spa · Fire-and-water bowls on stacked-stone pedestals · Large-format paver terrace with turf joints · Covered outdoor living room & kitchen · Fire table lounge",
    description:
      "A long, narrow pool runs the length of this Old Tappan backyard, with a shallow sun shelf at one end and a raised spa at the other. Along the water, sculptural fire-and-water bowls rise from stacked-stone pedestals, pairing the sound of falling water with the glow of flame at dusk. Large-format pavers laced with turf joints connect the pool to a covered outdoor living room with a fireplace, television and kitchen, while a low fire table anchors a second lounge on the terrace. Dark fencing, layered evergreens and red-leaf maples frame the yard and keep it private through every season.",
  },
  {
    slug: "miles",
    title: "Horizon Line",
    place: "New Jersey",
    year: 2025,
    scope:
      "Infinity edge pool & raised spa · Natural stone terraces · Fire feature · Covered lounge & outdoor kitchen · Landscape lighting",
    description:
      "A dark-finish vanishing-edge pool seems to pour straight into the landscape beyond, its surface mirroring the sky above. Beside it, a raised spa clad in fluted natural stone glows blue at dusk, while a sculptural fire bowl adds warmth along the garden’s edge. Large-format pale stone terraces, inlaid with fine lines of turf, connect the pool to a covered lounge and outdoor kitchen, and uplit trees and ornamental grasses complete the setting after dark.",
    credit: JIMI_SMITH,
  },
  {
    slug: "tweed",
    title: "The Long View",
    place: "New Jersey",
    year: 2025,
    scope:
      "Infinity-edge pool & raised spa · Automatic pool cover · Panoramic water view · Pool design & construction",
    description:
      "Built to meet the horizon, this infinity-edge pool stretches toward an open view of the water, its surface mirroring the sky from morning light to sunset. A raised spa sits beside the pool, and a curved edge detail follows the shape of the terrace wall. An automatic cover glides over the water when the pool is not in use, keeping it clean, protected and ready to enjoy. Every line was drawn to keep the view unbroken, so the pool reads less as a feature of the yard and more as part of the landscape beyond.",
    credit: JIMI_SMITH,
  },
  {
    slug: "church",
    title: "Mirrorline",
    place: "New Jersey",
    year: 2025,
    scope:
      "Perimeter overflow pool · Dark-finish mirror surface · Large-format stone terrace · Teak lounge seating · Modern outdoor living",
    description:
      "A perimeter overflow system holds the water just 2 millimeters from the edge, so the pool sits perfectly level with the terrace and reads like a sheet of black glass. With no visible coping or edge line, the surface mirrors the trees and the architecture around it, turning the pool into the quiet centerpiece of the courtyard. Large-format stone paving flows straight to the water’s edge, and teak loungers with white cushions line the far side, creating a calm, modern place to stay and take in the reflection.",
    credit: JIMI_SMITH,
  },
  {
    slug: "canfield",
    title: "The Gilded Edge",
    place: "New Jersey",
    year: 2025,
    scope:
      "Formal pool & spillover spa · Polished black stone spa · Bluestone & brick terrace · Fire bowls on brick piers · Tanning ledge · Perennial gardens",
    description:
      "A formal pool anchored by a raised spa in polished black stone, whose water spills in a smooth sheet into the pool below. Brick piers topped with sculptural white bowls frame the water on both sides, and a bluestone and brick terrace gives the space a composed, timeless character. Inside the pool, a pebble finish flecked with blue glass catches the light, while a shallow tanning ledge and wide steps invite you into the water. Layered white perennials and hydrangeas soften the stone and brick, making the garden feel established from the very first summer.",
    credit: JIMI_SMITH,
  },
  {
    slug: "pike",
    title: "The Garden Retreat",
    place: "New Jersey",
    year: 2025,
    scope:
      "Pool & raised spa with sheer descent · Water-spout vessels · Natural stone patio with turf inlay · Gravel fire pit lounge · Outdoor living & dining · Privacy plantings",
    description:
      "A raised spa releases a smooth sheet of water into the pool below, while two sculptural black vessels along the edge add a quieter stream and the soft sound of moving water. Around the pool, a stone patio inlaid with fine lines of turf stretches from the sun loungers to a shaded daybed, and wide steps lead the way into the water. Just beyond, a circular gravel fire pit lounge, an outdoor living room with a fire table and a dining area connect the pool to the house, so the whole yard works as one continuous place to gather. Palms, hydrangeas and layered plantings along a slatted privacy screen make the space feel secluded and resort-like.",
    credit: JIMI_SMITH,
  },
  {
    // Merges the former "margo" (2024) and "margo-way" (2023) projects — the
    // team confirmed they are the same property. Photos from both shoots live
    // in src/assets/projects/margo/.
    slug: "margo",
    title: "Stonewater",
    place: "New Jersey",
    year: 2024,
    scope:
      "Geometric stone terraces · Sculptural fire features · Linear water channels · Modern pool and spa · Layered garden setting",
    description:
      "A sequence of pale stone terraces steps down from the home, connecting the pool and spa with intimate places to gather. Slim water channels and clipped planting trace the crisp geometry, while sculptural fire bowls and a linear flame feature bring warmth to the courtyard after dusk. Surrounded by mature trees and layered greenery, the poolside feels both expansive and sheltered—a modern outdoor retreat shaped by stone, water, and fire.",
    credit: `${JIMI_SMITH} & DSAL Productions`,
  },
  {
    slug: "highwood",
    title: "Living Outside",
    place: "New Jersey",
    year: 2024,
    scope:
      "Poolside fire feature · Marble-look stone terrace · Sun shelf loungers · Raised spa with water spillway · Lush garden setting",
    description:
      "A broad stone terrace brings the pool, raised spa, and outdoor kitchen together in one welcoming retreat. In-water loungers create a place to unwind, while a sculptural fire feature anchors the foreground and adds a warm glow after sunset. Stepping stones set into the lawn lead through layered planting toward the water, balancing the clean lines of the hardscape with the privacy and softness of the garden.",
    credit: JIMI_SMITH,
  },
  {
    slug: "devon",
    title: "Poolside Retreat",
    place: "New Jersey",
    year: 2024,
    scope:
      "Modern swimming pool · Pale stone terrace · Integrated sun shelf · Outdoor lounge seating · Garden privacy",
    description:
      "A clean-lined pool anchors this tranquil outdoor living space, with a broad sun shelf for lounging and pale stone paving that connects the water to the home. A simple seating area sits just beyond the pool, while mature trees and layered planting create a sense of privacy. The restrained palette and generous open space make the garden feel like a natural extension of the home, designed for easy days by the water.",
    credit: JIMI_SMITH,
  },
  {
    slug: "hill-hollow",
    title: "The Poolside Estate",
    place: "New Jersey",
    year: 2024,
    scope:
      "Raised-edge swimming pool · Waterfall spillover · Dramatic evening lighting · Outdoor fire lounge · Lush garden setting",
    description:
      "At the heart of this outdoor living space, the raised pool sends a sheet of water over its tall stone edge, creating a striking waterfall effect. Blue lighting brings the cascade to life after dark, while a fire feature and covered lounge offer a warm place to gather beside the water. Framed by palms, flowering plants, and mature trees, the pool feels like a private resort woven into the garden.",
    credit: JIMI_SMITH,
  },
  {
    slug: "suffolk",
    title: "The Poolside Lounge",
    place: "New Jersey",
    year: 2024,
    scope:
      "Geometric swimming pool · Integrated sun shelf · Pale stone terrace · Umbrella-shaded lounge · Layered garden setting",
    description:
      "A generous stone terrace frames the crisp geometry of the pool, with a broad sun shelf offering a shallow place to relax in the water. Umbrella-shaded sofas and a separate fireside seating area make room for gathering around the pool throughout the day. Curved garden beds soften the clean lines with layered greenery, creating a polished outdoor living space that feels welcoming and easy to enjoy.",
    credit: JIMI_SMITH,
  },
  {
    slug: "spring-valley",
    title: "Garden Pool Escape",
    place: "New Jersey",
    year: 2023,
    scope:
      "Long swimming pool · Integrated spa · Pale stone terrace · Covered outdoor kitchen · Sun loungers and garden borders",
    description:
      "A long, clean-lined pool stretches beside a spacious stone terrace, with an attached spa and shallow entry area for relaxing by the water. The covered pavilion brings cooking and dining into the heart of the outdoor living space, while nearby loungers offer a sunny spot to unwind. Flowering garden beds and open lawn soften the broad paved area, creating an easy flow between the pool, patio, and backyard.",
    credit: JIMI_SMITH,
  },
  {
    slug: "kinnelon",
    title: "The Infinity Pool Retreat",
    place: "New Jersey",
    year: 2023,
    scope:
      "Infinity-edge pool · Curved stone-clad pool wall · Integrated spa · Sun shelf loungers · Outdoor fire feature",
    description:
      "The pool’s sweeping edge opens toward the wooded landscape, creating a resort-like setting that feels connected to its surroundings. A raised spa, shallow lounging shelf, and broad stone terrace bring different ways to enjoy the water together. Near the home, a linear fire feature adds a warm focal point for evenings outdoors, while the surrounding trees give the expansive poolside a sense of privacy.",
    credit: JIMI_SMITH,
  },
  {
    slug: "mount-englewood",
    title: "The Long Pool Retreat",
    place: "New Jersey",
    year: 2022,
    scope:
      "Long swimming pool · Integrated spa · Pale stone terrace · Covered outdoor lounge · Fire pit and cabana seating",
    description:
      "A long, straight pool draws the eye through this spacious outdoor living area, with a raised spa positioned at its far end. Broad stone terraces connect the water to a covered lounge, while cabana-style daybeds offer quieter spots to relax beside the lawn. A central fire feature brings people together after sunset, and mature trees frame the retreat with a feeling of privacy.",
    credit: JIMI_SMITH,
  },
  {
    slug: "ray",
    title: "The Backyard Pool Club",
    place: "New Jersey",
    year: 2022,
    scope:
      "Geometric swimming pool · Raised spa · Pool basketball hoop · Outdoor kitchen and bar · Fire lounge",
    description:
      "A generous pool and raised spa turn this backyard into a lively place to swim, play, and gather. A basketball hoop brings a playful touch to the water, while the covered patio combines an outdoor kitchen, bar seating, and a comfortable lounge around the fire table. Sun loungers sit on the lawn beside the pool, and tall evergreens add privacy around the crisp, modern setting.",
    credit: JIMI_SMITH,
  },
  {
    // The Website Reviews doc says this one needs newer photos — the current
    // ones are the 2022 shoot. Swap them in src/assets/projects/anderson/.
    slug: "anderson",
    title: "The Poolside Retreat",
    // Best guess from the folder name "Anderson Closter" — Closter is a real NJ
    // town, so this reads as street "Anderson" in Closter. Confirm with the client.
    place: "Closter, NJ",
    year: 2022,
    scope:
      "Swimming pool with integrated spa · Sun shelf loungers · Waterfall feature · Linear fire feature · Lush, private garden",
    description:
      "A spacious pool and mosaic-lined spa form the centerpiece of this garden retreat, with a shallow lounging area that brings the sunbeds right to the water’s edge. At the far end, water spills from a raised stone feature into the pool, adding movement and a gentle soundtrack to the setting. A linear fire feature warms the terrace after sunset, while mature trees and layered planting create a secluded backdrop for outdoor living.",
    credit: JIMI_SMITH,
  },
  {
    slug: "hillcrest",
    title: "The Water’s Edge",
    place: "New Jersey",
    year: 2022,
    scope:
      "Raised-edge pool · Waterfall spillways · Integrated spa · Sun shelf loungers · Fire pit terrace",
    description:
      "A raised pool edge features several slim spillways that send ribbons of water into the pool, adding movement and a soft water sound to the terrace. The integrated spa and shallow sun shelf create inviting places to unwind, while broad stone steps connect the water to a covered outdoor lounge. A fire pit anchors the seating area, and the surrounding lawn and mature trees make this a relaxed setting for spending time outdoors.",
    credit: JIMI_SMITH,
  },
];

// Real, verified customer feedback (Facebook/Google reviews). Only one review
// with full public text could be confirmed — add more here once you can pull
// exact quotes from the Google Business Profile or Facebook page.
export const testimonials = [
  {
    quote:
      "They did my previous house backyard 6 years ago and now did my new house. Both times the results and the service were great. I highly recommend them.",
    name: "Guy Avtalion",
    place: "Facebook review",
  },
];

// Sourced from the FAQ section of sjpoolsandlandscaping.com — trimmed for length,
// meaning kept intact.
export const faqs = [
  {
    category: "Pool Construction",
    items: [
      {
        q: "Should I include a spa in my pool installation?",
        a: "A spa is a beautiful focal point and offers real benefits — warm hydrotherapy for sore muscles, improved circulation, better sleep and relaxation. It's also useful for low-impact exercise and for socializing during cooler months.",
      },
      {
        q: "Which pool shape should I choose?",
        a: "The most popular shape for a gunite spa is circular, since it facilitates conversation and fits more people comfortably. That said, geometric shapes with straight edges — squares, rectangles or triangles — appeal to other homeowners depending on the property and style of the house.",
      },
      {
        q: "Can I build a pool in a small backyard?",
        a: "Yes. Gunite pools offer the design flexibility to fit tight spaces. We work with your setbacks, local building codes, minimum deck requirements and soil conditions to find a shape and layout that makes the most of the space you have.",
      },
      {
        q: "How much does pool construction cost?",
        a: "Our basic inground pool and deck starts at around $150,000 and can range up from there depending on size, depth, amenities and materials chosen. Financing is available for qualified buyers.",
      },
      {
        q: "What does the estimate process look like?",
        a: "Our designers measure your backyard and walk the site with you. We talk through how you'll use the space, pool shape and dimensions, whether to include a spa, and any automation you want — then put together a layout that fits your budget and local codes.",
      },
    ],
  },
  {
    category: "Landscaping & Hardscaping",
    items: [
      {
        q: "How can I remove snow without damaging a new installation?",
        a: "Conventional snow removal methods — shoveling, snow blowing and plowing — are fine for most residential pavers, patios and walkways.",
      },
      {
        q: "Should I seal my patio or walkway?",
        a: "Sealing is optional. It makes stains easier to remove and enhances the color of the stone, but sealers need to be reapplied every 2–3 years to keep that look.",
      },
      {
        q: "What are the advantages of brick pavers?",
        a: "Brick pavers have a minimum compressive strength of 8,000 psi and hold up well through New Jersey's freeze/thaw cycles. The joints allow slight movement without cracking, and individual pavers can be lifted and replaced for utility access or repairs — something poured concrete can't do.",
      },
      {
        q: "How much do pavers cost?",
        a: "Pricing depends on the color and style of paver, the size and complexity of the project, base preparation needed, site accessibility and any extras like planting beds or lighting. Contact us for a free estimate.",
      },
      {
        q: "What's the difference between landscaping and hardscaping?",
        a: "Landscaping is the umbrella term for both. Hardscaping covers non-living elements — stone, walls, decks and patios. Softscaping covers the living side — planting, grading and mulching.",
      },
    ],
  },
];
