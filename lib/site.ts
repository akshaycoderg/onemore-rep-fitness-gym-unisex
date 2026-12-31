export const site = {
  name: "ONE'MORE REP",
  fullName: "ONE'MORE REP FITNESS GYM UNISEX",
  category: "Unisex Fitness Center",
  tagline: "Strength, Conditioning & Unisex Training in Lakhimpur.",
  phoneDisplay: "+91 77839 44135",
  phoneFormatted: "077839 44135",
  phoneHref: "tel:+917783944135",
  whatsappNumber: "917783944135",
  address:
    "Kheri Club Rd, behind Company Garden, Police Line, Lakhimpur, Uttar Pradesh 262701, India",
  addressShort: "Police Line, Lakhimpur",
  // Draft hours supplied for initial content; confirm with the owner before publication.
  hours: [
    { day: "Monday", time: "5:30 AM – 10:00 PM (draft)" },
    { day: "Tuesday", time: "5:30 AM – 10:00 PM (draft)" },
    { day: "Wednesday", time: "5:30 AM – 10:00 PM (draft)" },
    { day: "Thursday", time: "5:30 AM – 10:00 PM (draft)" },
    { day: "Friday", time: "5:30 AM – 10:00 PM (draft)" },
    { day: "Saturday", time: "5:30 AM – 10:00 PM (draft)" },
    { day: "Sunday", time: "Closed (draft; confirm with owner)" },
  ],
  // Official Google Maps short link supplied for this gym.
  mapsUrl: "https://maps.app.goo.gl/9osLhCx6f4TTSRrk6",
  googleReviewsUrl: "https://maps.app.goo.gl/9osLhCx6f4TTSRrk6",
  mapsDirectionsUrl: "https://maps.app.goo.gl/9osLhCx6f4TTSRrk6",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=ONE%27MORE+REP+FITNESS+GYM+UNISEX%2C+Kheri+Club+Rd%2C+behind+Company+Garden%2C+Police+Line%2C+Lakhimpur%2C+Uttar+Pradesh+262701&output=embed",
} as const;

/** Website statistics supplied for the initial site content. */
export const stats = {
  rating: "4.8/5",
  ratingLabel: "4.8/5 Google Rating",
  reviews: "43+",
  reviewsLabel: "43+ Google Reviews",
  facility: "Unisex Fitness Facility",
  coaching: "Daily Coaching (draft; confirm with owner)",
} as const;

export const aboutParagraphs = [
  "ONE'MORE REP FITNESS GYM UNISEX is a unisex fitness center located on Kheri Club Road, behind Company Garden, near Police Line, Lakhimpur. The gym provides a fitness environment focused on strength training, cardio and guided workouts for individuals looking to improve their fitness and overall well-being.",
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Membership", href: "#membership" },
  { label: "Programs", href: "#facilities" },
  { label: "Trainers", href: "#trainers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
] as const;

/** Encode once, open in a new tab. Replace the number in one place if it changes. */
export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const generalMessage =
  "Hello ONE'MORE REP FITNESS GYM UNISEX, I would like to know more about membership and training options.";

export const generalWhatsappUrl = whatsappUrl(generalMessage);

export type Plan = {
  id: string;
  name: string;
  price: string;
  unit: string;
  note: string;
  features: string[];
  popular?: boolean;
  message: string;
};

/**
 * Only the monthly starting price (₹1,200) was supplied, and it is a
 * placeholder to confirm before publication. All other plan prices and
 * benefits are draft content. Messages are encoded by whatsappUrl().
 */
export const plans: Plan[] = [
  {
    id: "daily",
    name: "Daily Pass",
    price: "Contact",
    unit: "for Pricing",
    note: "Draft plan — confirm availability and pricing with the owner.",
    features: [
      "Strength training focus",
      "Cardio focus",
      "Draft benefits — confirm with owner",
    ],
    message:
      "Hello ONE'MORE REP FITNESS GYM UNISEX, I am interested in a Daily Pass. Please share availability, pricing and joining details.",
  },
  {
    id: "monthly",
    name: "Monthly Plan",
    price: "₹1,200",
    unit: "starting / month",
    note: "Placeholder price — confirm before publication.",
    features: [
      "Strength training focus",
      "Cardio focus",
      "Guided workouts focus",
      "Draft benefits — confirm with owner",
    ],
    popular: true,
    message:
      "Hello ONE'MORE REP FITNESS GYM UNISEX, I am interested in the Monthly Plan starting from ₹1,200 (placeholder). Please confirm the current price and joining details.",
  },
  {
    id: "half-yearly",
    name: "Half-Yearly Plan",
    price: "Contact",
    unit: "for Pricing",
    note: "Draft plan — confirm availability and pricing with the owner.",
    features: [
      "Strength training focus",
      "Cardio focus",
      "Guided workouts focus",
      "Draft benefits — confirm with owner",
    ],
    message:
      "Hello ONE'MORE REP FITNESS GYM UNISEX, I am interested in a Half-Yearly Plan. Please share availability, pricing and joining details.",
  },
  {
    id: "annual",
    name: "Annual Plan",
    price: "Contact",
    unit: "for Pricing",
    note: "Draft plan — confirm availability and pricing with the owner.",
    features: [
      "Strength training focus",
      "Cardio focus",
      "Guided workouts focus",
      "Draft benefits — confirm with owner",
    ],
    message:
      "Hello ONE'MORE REP FITNESS GYM UNISEX, I am interested in an Annual Plan. Please share availability, pricing and joining details.",
  },
];

export const features = [
  {
    number: "01",
    title: "Daily Coaching (draft)",
    description: `Website statistic: ${stats.coaching}.`,
    icon: "users",
  },
  {
    number: "02",
    title: "Strength & Cardio",
    description:
      "The gym's stated focus includes strength training and cardio for overall fitness and well-being.",
    icon: "dumbbell",
  },
  {
    number: "03",
    title: "Guided Workouts",
    description:
      "Guided workouts are part of the supplied gym description. Contact us to confirm what is currently offered.",
    icon: "heart",
  },
];

export type Program = {
  title: string;
  description: string;
  image: string;
  tag: string;
};

/** Program cards 1–4 reflect the supplied description; 5–7 are draft slots. */
export const programs: Program[] = [
  {
    title: "Strength Training",
    description:
      "Draft training description based on the gym's stated focus on strength training. Confirm exact sessions with the owner.",
    image: "/images/program-1-omr.jpg",
    tag: "Strength",
  },
  {
    title: "Cardio Training",
    description:
      "Draft training description based on the gym's stated focus on cardio. Confirm exact sessions with the owner.",
    image: "/images/program-2-omr.jpg",
    tag: "Cardio",
  },
  {
    title: "Guided Workouts",
    description:
      "Draft training description based on the gym's stated focus on guided workouts. Confirm format with the owner.",
    image: "/images/program-3-omr.jpg",
    tag: "Guided",
  },
  {
    title: "Unisex Training",
    description:
      "Draft program slot for a unisex fitness environment. Confirm the current schedule and format with the owner.",
    image: "/images/program-4-omr.jpg",
    tag: "Unisex",
  },
  {
    title: "Program 05 (Draft)",
    description:
      "Placeholder program slot. Replace with confirmed program details from the owner.",
    image: "/images/program-5-omr.jpg",
    tag: "Draft",
  },
  {
    title: "Program 06 (Draft)",
    description:
      "Placeholder program slot. Replace with confirmed program details from the owner.",
    image: "/images/program-6-omr.jpg",
    tag: "Draft",
  },
  {
    title: "Program 07 (Draft)",
    description:
      "Placeholder program slot. Replace with confirmed program details from the owner.",
    image: "/images/program-7-omr.jpg",
    tag: "Draft",
  },
];

export const amenities = [
  "Unisex fitness center",
  "Strength training focus (per gym description)",
  "Cardio training focus (per gym description)",
  "Guided workouts focus (per gym description)",
  "Draft facility 01 — confirm with owner",
  "Draft facility 02 — confirm with owner",
  "Draft facility 03 — confirm with owner",
  "Draft facility 04 — confirm with owner",
  "Draft facility 05 — confirm with owner",
  "Draft facility 06 — confirm with owner",
  "Draft facility 07 — confirm with owner",
  "Draft facility 08 — confirm with owner",
];

export const whyChoose = [
  "Unisex fitness center in Lakhimpur",
  "Kheri Club Road, behind Company Garden, near Police Line",
  "Strength, cardio and guided workout focus",
  "Draft reason 01 — confirm with owner",
  "Draft reason 02 — confirm with owner",
  "Draft reason 03 — confirm with owner",
  "Draft reason 04 — confirm with owner",
];

/** Placeholder role cards — no coach names, experience or qualifications are claimed. */
export const trainers = [
  {
    role: "Draft Profile 01",
    focus: "Placeholder — add real coach details after owner confirmation.",
    image: "/images/trainer-1-omr.jpg",
  },
  {
    role: "Draft Profile 02",
    focus: "Placeholder — add real coach details after owner confirmation.",
    image: "/images/trainer-2-omr.jpg",
  },
  {
    role: "Draft Profile 03",
    focus: "Placeholder — add real coach details after owner confirmation.",
    image: "/images/trainer-3-omr.jpg",
  },
];

export type Transformation = {
  id: string;
  title: string;
  category: string;
  extraCategory?: string;
  description: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
};

/**
 * Sample images supplied for this website, paired to preserve the interactive
 * before/after sliders. These are illustrative visuals only, NOT verified
 * member results. Replace the JPGs in public/images/transformations/ with
 * consented real photographs before presenting them as genuine results.
 */
export const transformations: Transformation[] = [
  {
    id: "transformation-1",
    title: "Strength & Conditioning",
    category: "Illustrative",
    description:
      "Sample comparison visual only. Replace with a consented member photograph before publication.",
    before: "/images/transformations/before-1-omr.jpg",
    after: "/images/transformations/after-1-omr.jpg",
    beforeAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
    afterAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
  },
  {
    id: "transformation-2",
    title: "Cardio & Endurance",
    category: "Illustrative",
    description:
      "Sample comparison visual only. Replace with a consented member photograph before publication.",
    before: "/images/transformations/before-2-omr.jpg",
    after: "/images/transformations/after-2-omr.jpg",
    beforeAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
    afterAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
  },
  {
    id: "transformation-3",
    title: "Consistency & Fitness",
    category: "Illustrative",
    description:
      "Sample comparison visual only. Replace with a consented member photograph before publication.",
    before: "/images/transformations/before-3-omr.jpg",
    after: "/images/transformations/after-3-omr.jpg",
    beforeAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
    afterAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
  },
  {
    id: "transformation-4",
    title: "Unisex Training",
    category: "Illustrative",
    extraCategory: "Draft visual",
    description:
      "Sample comparison visual only. Replace with a consented member photograph before publication.",
    before: "/images/transformations/before-4-omr.jpg",
    after: "/images/transformations/after-4-omr.jpg",
    beforeAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
    afterAlt:
      "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX — illustrative only, not a verified member result.",
  },
];

/**
 * Temporary placeholder testimonials supplied for initial content. They are
 * explicitly marked as unverified samples and must not be presented as genuine
 * Google customer reviews. The third card reserves space for a real review.
 */
export const reviews = [
  {
    name: "Aman Verma",
    initials: "AV",
    quote: "Solid equipment and motivating crowd near Police Line.",
    status: "Sample · Not verified",
  },
  {
    name: "Pooja Mishra",
    initials: "PM",
    quote: "Clean floor and helpful trainers for beginners.",
    status: "Sample · Not verified",
  },
  {
    name: "Reserved for verified review",
    initials: "—",
    quote:
      "Placeholder slot. Replace with an actual Google review only after verifying it with the owner.",
    status: "Placeholder",
  },
];

export const gallery = [
  {
    image: "/images/gallery-1-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 01",
  },
  {
    image: "/images/gallery-2-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 02",
  },
  {
    image: "/images/gallery-3-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 03",
  },
  {
    image: "/images/gallery-4-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 04",
  },
  {
    image: "/images/gallery-5-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 05",
  },
  {
    image: "/images/gallery-6-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 06",
  },
  {
    image: "/images/gallery-7-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 07",
  },
  {
    image: "/images/gallery-8-omr.jpg",
    alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
    caption: "Sample photo 08",
  },
];
