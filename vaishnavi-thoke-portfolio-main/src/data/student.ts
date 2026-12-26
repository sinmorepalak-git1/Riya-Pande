/**
 * Single source of truth for all student-specific portfolio data.
 *
 * To create a portfolio for a new student, edit ONLY this file.
 * Any optional string left as "" or array left as [] is hidden automatically.
 */

export type AccentColor = "violet" | "cyan" | "blue" | "teal";

export type SocialLink = {
  label: string;
  href: string;
  /** Icon name: "Linkedin" | "Instagram" | "Github" | "Globe" | "Mail" */
  icon: string;
};

export type SkillItem = {
  label: string;
  /** Optional icon name from the iconMap in src/routes/index.tsx */
  icon?: string;
};

export type SkillGroup = {
  title: string;
  accent?: AccentColor;
  icon?: string;
  items: SkillItem[];
};

export type ProjectItem = {
  title: string;
  description: string;
  code?: string;
  link?: string;
  icon?: string;
};

export type CertificationItem = {
  title: string;
  issuer?: string;
  year?: string;
  link?: string;
  icon?: string;
};

export type LaunchpadItem = {
  title: string;
  category: string;
  icon?: string;
  accent?: AccentColor;
};

export interface StudentProfile {
  fullName: string;
  displayName: string;
  brandName: string;
  initials: string;
  email: string;
  phone: string;
  /** Optional digits-only WhatsApp number; defaults to digits extracted from `phone`. */
  whatsappNumber?: string;
  college: string;
  collegeShort?: string;
  degree: string;
  degreeShort: string;
  /** Leave "" if branch should not be displayed. */
  branch: string;
  academicYear: string;
  division: string;
  educationWatermark?: string;

  socials: SocialLink[];

  hero: {
    eyebrow: string;
    greeting: string;
    /** Split full name styling: first part plain, highlight part gradient. */
    nameFirst: string;
    nameHighlight: string;
    roles: string[];
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    codeTag: string;
    chipLabel: string;
    topCard: { title: string; subtitle: string; icon?: string };
    bottomCard: { title: string; subtitle: string; icon?: string };
    metaText?: string;
  };

  about: {
    eyebrow: string;
    headingLine1: string;
    headingHighlight: string;
    description: string;
    educationKicker: string;
    focusKicker: string;
    focusTitle: string;
    focusMain: string;
    focusCopy: string;
    quote: string;
  };

  skillsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };

  /** Grouped skills & interests rendered as glassmorphism cards. */
  skills: SkillGroup[];
  /** Optional standalone interests list (hidden when empty). */
  interests: string[];
  /** Optional standalone hobbies list (hidden when empty). */
  hobbies: string[];

  projectsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional projects list (hidden when empty). */
  projects: ProjectItem[];

  certificationsSection?: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };
  /** Optional certifications list (hidden when empty). */
  certifications: CertificationItem[];

  launchpadsSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    footnote: string;
  };
  /** Learning programs / launchpads (hidden when empty). */
  launchpads: LaunchpadItem[];

  educationSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
  };

  contactSection: {
    eyebrow: string;
    headingStart: string;
    headingHighlight: string;
    description: string;
    emailButtonLabel: string;
    whatsappButtonLabel: string;
    formStep: string;
    formTitle: string;
    formSubtitle: string;
    privacyNote: string;
  };

  closing: {
    highlight: string;
    rest: string;
  };

  footer: {
    tagline: string;
  };

  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
}

export const student: StudentProfile = {
  fullName: "Riya Pande",
  displayName: "Riya Pande",
  brandName: "Riya",
  initials: "RP",
  email: "riyapande007@gmail.com",
  phone: "+91 9021404203",
  whatsappNumber: "919021404203",
  college: "DBATU",
  collegeShort: "",
  degree: "",
  degreeShort: "",
  branch: "IT",
  academicYear: "1st Year",
  division: "C",
  educationWatermark: "01",

  // Add social profile URLs here if available.
  socials: [],

  hero: {
    eyebrow: "Welcome to my portfolio",
    greeting: "Hi, I'm",
    nameFirst: "Riya",
    nameHighlight: "Pande",
    roles: [
      "Artificial Intelligence Enthusiast",
      "1st Year IT-C Student",
      "DBATU Student",
    ],
    description:
      "I'm Riya Pande, a 1st Year IT-C student at DBATU. My primary interest is Artificial Intelligence, and I am focused on learning and growing in this field alongside my studies.",
    primaryCtaLabel: "Explore My Interest",
    secondaryCtaLabel: "Let's Connect",
    codeTag: "< ai />",
    chipLabel: "1ST YEAR · IT-C",
    topCard: {
      title: "Primary Interest",
      subtitle: "Artificial Intelligence",
      icon: "Brain",
    },
    bottomCard: {
      title: "Academic Details",
      subtitle: "1st Year · IT-C · DBATU",
      icon: "GraduationCap",
    },
    metaText: "1st Year · IT-C · DBATU",
  },

  about: {
    eyebrow: "A little about me",
    headingLine1: "Exploring",
    headingHighlight: "Artificial Intelligence",
    description:
      "I'm Riya Pande, currently in my 1st Year in Branch/Division IT-C at DBATU. My primary interest is Artificial Intelligence.",
    educationKicker: "Where I am now",
    focusKicker: "Primary interest",
    focusTitle: "Artificial Intelligence",
    focusMain: "Artificial Intelligence",
    focusCopy:
      "Artificial Intelligence is my primary area of interest alongside my 1st Year IT-C studies at DBATU.",
    quote: "Curiosity in Artificial Intelligence, grounded in steady academic learning.",
  },

  skillsSection: {
    eyebrow: "What I focus on",
    headingStart: "Interest &",
    headingHighlight: "Focus.",
    description:
      "Highlighting my primary interest in Artificial Intelligence and my current academic profile at DBATU.",
    footnote: "Artificial Intelligence is my primary area of interest.",
  },

  skills: [
    {
      title: "Primary Interest",
      accent: "violet",
      icon: "Brain",
      items: [{ label: "Artificial Intelligence", icon: "Brain" }],
    },
    {
      title: "Academic Profile",
      accent: "cyan",
      icon: "GraduationCap",
      items: [
        { label: "DBATU", icon: "Building2" },
        { label: "1st Year", icon: "Calendar" },
        { label: "IT-C", icon: "Layers" },
      ],
    },
  ],

  interests: [],
  hobbies: [],

  projectsSection: {
    eyebrow: "Selected work",
    headingStart: "Featured",
    headingHighlight: "Projects.",
    description: "Practical work, experiments, and projects built while learning.",
  },
  projects: [],

  certificationsSection: {
    eyebrow: "Credentials",
    headingStart: "Certifications &",
    headingHighlight: "Courses.",
    description: "Verified courses and certifications earned along the way.",
  },
  certifications: [],

  launchpadsSection: {
    eyebrow: "Continuous learning",
    headingStart: "My Learning",
    headingHighlight: "Journey.",
    description: "Learning programs supporting my academic growth.",
    footnote: "",
  },
  launchpads: [],

  educationSection: {
    eyebrow: "The foundation",
    headingStart: "1st Year at",
    headingHighlight: "DBATU.",
    description:
      "1st Year student in Branch/Division IT-C at DBATU, with a primary interest in Artificial Intelligence.",
  },

  contactSection: {
    eyebrow: "A message starts it",
    headingStart: "Let's Connect on",
    headingHighlight: "Artificial Intelligence.",
    description:
      "Have a question or want to connect about Artificial Intelligence? Reach out via email, phone, or WhatsApp.",
    emailButtonLabel: "Email Me",
    whatsappButtonLabel: "WhatsApp",
    formStep: "01 / SAY HELLO",
    formTitle: "Send a message",
    formSubtitle: "Your note goes straight to my portfolio inbox.",
    privacyNote: "Your contact details are only used to respond to your message.",
  },

  closing: {
    highlight: "AI.",
    rest: "Curiosity. Learning.",
  },

  footer: {
    tagline: "1st Year IT-C · DBATU · Artificial Intelligence.",
  },

  seo: {
    title: "Riya Pande | Portfolio",
    description:
      "Meet Riya Pande, a 1st Year IT-C student at DBATU with a primary interest in Artificial Intelligence.",
    ogTitle: "Riya Pande | Portfolio",
    ogDescription:
      "1st Year IT-C student at DBATU with a primary interest in Artificial Intelligence.",
  },
};

export function getEmailHref(profile: StudentProfile = student): string {
  return `mailto:${profile.email}`;
}

export function getPhoneHref(profile: StudentProfile = student): string {
  return `tel:${profile.phone.replace(/\s+/g, "")}`;
}

export function getWhatsAppHref(profile: StudentProfile = student): string {
  const digits = (profile.whatsappNumber || profile.phone).replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}
