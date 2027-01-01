/**
 * CENTRAL SITE CONFIGURATION — NOURY (Nourredine Hamed)
 * -----------------------------------------------------------------------------
 * Grounded strictly in Nourredine Hamed's actual CV and public GitHub repos.
 */

export interface ContactLink {
  value: string | null;
  placeholder: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    fullName: string;
    concept: string;
    roleHeadline: string;
    coreMessage: string;
    introLabel: string;
    heroHeadline: string;
    heroSubheadline: string;
  };
  availability: {
    show: boolean;
    tag: string;
    message: string;
    state: "neutral" | "available" | "focused";
  };
  contact: {
    email: ContactLink;
    phone: ContactLink;
    linkedin: ContactLink;
    github: ContactLink;
    location: {
      value: string;
      note: string;
    };
    collaborationMessage: string;
  };
  cv: {
    filePath: string | null;
    label: string;
    placeholderNote: string;
  };
  navigation: Array<{
    label: string;
    href: string;
    code: string;
  }>;
}

export const siteConfig: SiteConfig = {
  brand: {
    name: "NOURY",
    fullName: "Nourredine Hamed",
    concept: "ENGINEERING & VISUAL STORYTELLING",
    roleHeadline: "Full-Stack Software Engineer | IoT & Cloud Engineer | Video Editor",
    coreMessage:
      "I build digital experiences and connected systems, and I create visual stories that make ideas memorable.",
    introLabel: "NOURREDINE HAMED // C# · .NET · ANGULAR · REACT · IOT · VIDEO",
    heroHeadline: "Engineering ideas. Creating experiences.",
    heroSubheadline:
      "I'm Nourredine Hamed — a Full-Stack Software Engineer and Master's student in IoT exploring the intersection of software architecture, connected systems, and visual storytelling.",
  },
  availability: {
    show: true,
    tag: "TUNIS, TN // IOT MASTER'S",
    message: "Open to full-stack, IoT & cloud engineering roles and creative video collaborations",
    state: "focused",
  },
  contact: {
    email: {
      value: "hamednouri48@gmail.com",
      placeholder: "Configure email address in src/data/site.ts",
    },
    phone: {
      value: "+216 27 946 168",
      placeholder: "Configure phone number in src/data/site.ts",
    },
    linkedin: {
      value: "https://linkedin.com/in/nourredine-hamed",
      placeholder: "Configure LinkedIn URL in src/data/site.ts",
    },
    github: {
      value: "https://github.com/NourredineHamed/",
      placeholder: "Configure GitHub URL in src/data/site.ts",
    },
    location: {
      value: "Tunis, Tunisia",
      note: "Master's studies at ISET Mahdia · Open to Tunisia, remote international roles & European opportunities",
    },
    collaborationMessage:
      "Whether you are hiring for Full-Stack (.NET, Angular, React, TypeScript), IoT & Azure Cloud roles or looking for video editing & visual storytelling with Premiere Pro and CapCut, let's connect.",
  },
  cv: {
    filePath: "/cv/Nourredine_Hamed_CV.pdf",
    label: "Download CV",
    placeholderNote:
      "Place your PDF in public/cv/ and set cv.filePath in src/data/site.ts.",
  },
  navigation: [
    { label: "Home", href: "/", code: "00" },
    { label: "Engineering", href: "/engineering", code: "01" },
    { label: "Creative Studio", href: "/creative", code: "02" },
    { label: "About", href: "/about", code: "03" },
    { label: "Contact", href: "/contact", code: "04" },
  ],
};
