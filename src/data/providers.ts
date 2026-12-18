import type { ImageMetadata } from "astro";
import careyImg from "../assets/bio_carey.png";
import airicaImg from "../assets/bio_airica.JPG";
import meganImg from "../assets/bio_megan2.JPG";
import arwynImg from "../assets/bio_arwyn.jpg";

export interface Provider {
  id: string;
  name: string;
  /** Post-nominal letters as shown on the page, e.g. "DNP, FNP-C". */
  credentials: string;
  /** Plain-language role, used for schema.org Person `jobTitle`. */
  jobTitle: string;
  status?: string;
  /** Optional schedule note shown on the card, e.g. "Sees patients Tuesday–Friday". */
  schedule?: string;
  image: ImageMetadata;
  /** Institutions attended, for schema.org `alumniOf`. */
  alumniOf: string[];
  /** Clinical focus areas, for schema.org `knowsAbout`. */
  knowsAbout: string[];
  bio: string[];
}

// Single source of truth for provider info. Consumed by Providers.astro for
// rendering and by index.astro to emit Person structured data — keeping the
// visible page and the schema in sync (important for medical E-E-A-T).
export const providers: Provider[] = [
  {
    id: "carey",
    name: "Carey Phelan",
    credentials: "DNP, FNP-C",
    jobTitle: "Family Nurse Practitioner",
    image: careyImg,
    alumniOf: ["Gonzaga University"],
    knowsAbout: [
      "Primary care",
      "Functional medicine",
      "Critical care",
      "Internal medicine",
      "Mental health",
    ],
    bio: [
      "A board-certified Family Nurse Practitioner who earned her Doctor of Nursing Practice degree from Gonzaga University—GO ZAGS!",
      "She brings a diverse clinical background, having practiced in critical care/ER, internal medicine, mental health, and care for the developmentally delayed population.",
      "Outside of her practice, Carey enjoys scuba diving with her husband, gardening, and spending time with her beloved dogs.",
    ],
  },
  {
    id: "airica",
    name: "Airica Rishavy",
    credentials: "DNP, FNP",
    jobTitle: "Family Nurse Practitioner",
    status: "✓ Accepting New Patients",
    // In January 2027, change to "Sees patients Tuesday–Friday".
    schedule: "Starting January: sees patients Tuesday–Friday",
    image: airicaImg,
    alumniOf: ["Montana State University", "Regis University"],
    knowsAbout: [
      "Primary care",
      "Functional medicine",
      "Urgent care",
      "Emergency medicine",
      "Post-anesthesia care",
    ],
    bio: [
      "Earned her Doctor of Nursing Practice from Montana State University, after earning a Bachelor of Science in Nursing from Regis University and a Bachelor of Science in Sociology from Montana State University.",
      "Her nursing background includes experience in Urgent Care, Same Day Services, the Post-Anesthesia Care Unit (PACU), and the Emergency Department.",
      "She is board-certified by the American Academy of Nurse Practitioners.",
      "A proud Montana native, Airica enjoys spending time outdoors. She finds peace and joy on the trails with her husband, Andy, and their dog, Willow, by her side.",
    ],
  },
  {
    id: "megan",
    name: "Megan Macke",
    credentials: "DNP, FNP",
    jobTitle: "Family Nurse Practitioner",
    status: "✓ Accepting New Patients",
    image: meganImg,
    alumniOf: ["University of Mary"],
    knowsAbout: [
      "Primary care",
      "Functional medicine",
      "Women's health",
      "Fertility Education and Medical Management (FEMM)",
      "Hormonal and menstrual health",
    ],
    bio: [
      "A board-certified Family Nurse Practitioner who earned her Doctor of Nursing Practice degree from the University of Mary in Bismarck, ND. Originally from Billings, MT, she is proud to serve the Helena community.",
      "Megan has a special interest in women's health and primary care. She has pursued advanced training in Fertility Education and Medical Management (FEMM) to provide patients with comprehensive guidance on hormonal health, menstrual cycles, and evidence-based care options supporting ovulation/fertility.",
      "In addition to her clinical work, Megan enjoys life with her husband, their three kids, and their Goldendoodle. Together, they love spending time outdoors camping, boating, along with traveling internationally.",
    ],
  },
  {
    id: "arwyn",
    name: "Arwyn Howard",
    credentials: "ANP-BC",
    jobTitle: "Adult Nurse Practitioner",
    status: "✓ Accepting Established Rheumatology Patients & Primary Care Patients",
    // Remove after she starts seeing patients on January 5, 2027.
    schedule: "Starting January 5th",
    image: arwynImg,
    alumniOf: ["Montana State University", "University of Wisconsin–Madison"],
    knowsAbout: [
      "Rheumatology",
      "Primary care",
      "Functional medicine",
      "Autoimmune conditions",
      "Chronic disease",
      "Internal medicine",
    ],
    bio: [
      "Arwyn is a board-certified adult nurse practitioner offering rheumatology and primary care with a functional medicine focus. She cares for adults navigating autoimmune conditions, chronic disease, and the confusing space in between.",
      "She earned her BSN from MSU-Bozeman, MSN from the University of Wisconsin-Madison, and completed the core curriculum at the Institute for Functional Medicine. Her clinical background spans neurosurgery and neurology, internal medicine, pulmonary and sleep medicine, and vascular interventional radiology. Prior to joining South Hills Medicine, she spent over 3 years practicing rheumatology at St. Peter's in Helena.",
      "As a clinician who became a patient herself, Arwyn knows how isolating and frightening the search for answers can be. She believes good medicine begins with being truly heard and understood. A creative and compassionate soul, she practices with patience and respect: meeting people where they are, uncovering root causes together, and turning insight into actions that fit real life. She walks with her patients through the changing seasons of their lives, helping build personal agency and shift the trajectory of health.",
      "A Helena native, Arwyn is grateful to be caring for the community she grew up in. Outside the clinic, you'll find her with her husband, Joel, their families and pets, tending a growing plant collection, spending time outside, or showing off whatever project is taking shape on her knitting needles.",
    ],
  },
];
