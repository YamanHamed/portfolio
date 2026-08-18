export type Language = "en" | "ar";
import { type LucideIcon } from "lucide-react";

export type Tool = {
  name: string;
  icon: LucideIcon;
};
export type Domain = {
  title: string;
  icon: LucideIcon;
  accent: string;
  desc: string;
  tools: Tool[];
};
export type SocialLink = {
  label: string;
  icon: LucideIcon;
  href: string;
};

export type ContactFormTranslation = {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  btnSending: string;
  btnDefault: string;
  btnSuccess: string;
  subjectTemplate: string;
};
export interface Translations {
  nav: {
    about: string;
    work: string;
    tools: string;
    contact: string;
    letsTalk: string;
    backToPortfolio: string;
  };
  hero: {
    badge: string;
    titleFirst: string;
    titleLast: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    badge: string;
    headingPrefix: string;
    headingIdea: string;
    headingTo: string;
    headingProduction: string;
    paragraph1: string;
    paragraph2: string;
    stats: {
      stat1Value: string;
      stat1Label: string;
      stat2Value: string;
      stat2Label: string;
      stat3Value: string;
      stat3Label: string;
    };
    pillars: {
      interactive: {
        title: string;
        desc: string;
      };
      responsive: {
        title: string;
        desc: string;
      };
      backend: {
        title: string;
        desc: string;
      };
    };
    coreRole: string;
  };
  tools: {
    badge: string;
    titleMain: string;
    titleAccent: string;
    domains: Domain[];
  };
  projects: {
    badge: string;
    headingPrefix: string;
    headingHighlight: string;
    viewCaseStudy: string;
    contactPrompt: string;
    // Hardcoded UI labels from the interactive components
    liveDashboard: string;
    hoverToReveal: string;
    gamesTitle: string;
    gamesTech: string;
    viewLive: string;
    viewCode: string;
  };
  contact: {
    badge: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    form: ContactFormTranslation;
    emailLabel: string;
    phoneLabel: string;
    emailAddress: string;
    socialsLabel: string;
    socials: SocialLink[];
    infoBox: string;
    footerText: string;
    backToTop: string;
  };
  caseStudy: {
    backToPortfolio: string;
    aboutProject: string;
    goals: string;
    problemSolved: string;
    preview: string;
    interface: string;
    technical: string;
    howBuilt: string;
    builtWith: string;
    nextProject: string;
  };
}
