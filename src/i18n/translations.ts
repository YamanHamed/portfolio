import { Translations } from "./types";
import { Github, Linkedin, Twitter } from "lucide-react";

import {
  Layout,
  Server,
  Wrench,
  Atom,
  Boxes,
  GitBranch,
  PenTool,
} from "lucide-react";

export const dictionary: Record<"en" | "ar", Translations> = {
  en: {
    nav: {
      about: "About",
      work: "Work",
      tools: "Tools",
      contact: "Contact",
      letsTalk: "Let's talk",
      backToPortfolio: "Back to portfolio",
    },
    hero: {
      badge: "Web Developer",
      titleFirst: "Yaman",
      titleLast: "Hamed",
      description:
        "I build full-stack web applications where thoughtful interfaces, responsive frontends, and dependable backends meet.",
      primaryCta: "View my work",
      secondaryCta: "About me",
    },
    about: {
      badge: "About Me",
      headingPrefix: "I build the app from a ",
      headingIdea: "single idea",
      headingTo: " to ",
      headingProduction: "production",
      paragraph1:
        "My journey into tech started out of pure curiosity for how software works under the hood, which naturally grew into a full-time dedication to web development.",
      paragraph2:
        " Along the way, this journey taught me a lot and gave me more than I ever expected. Just thinking about how starting with C++ and the basics of problem-solving turned into building systems, designing interfaces, and creating frontends makes me love this work even more and pushes me to keep growing.  ",
      stats: {
        stat1Value: "3+",
        stat1Label: "Years building",
        stat2Value: "20+",
        stat2Label: "Projects shipped",
        stat3Value: "Full",
        stat3Label: "Stack coverage",
      },
      pillars: {
        interactive: {
          title: "Designing Interactive Interfaces",
          desc: "Crafting motion-rich, intuitive interfaces that respond to every interaction with intention and personality.",
        },
        responsive: {
          title: "Building Responsive Frontends",
          desc: "Architecting fluid, accessible frontends that adapt gracefully from the smallest phone to the widest display.",
        },
        backend: {
          title: "Building Reliable Backends",
          desc: "Engineering robust backends with clean APIs, secure data flow, and architecture built to scale.",
        },
      },
      coreRole: "Full Stack",
    },
    projects: {
      badge: "Selected Work",
      headingPrefix: "Projects built end-to-end,",
      headingHighlight: " from database to pixel.",
      viewCaseStudy: "View case study",
      contactPrompt: "Have a project in mind?",
      liveDashboard: "Live Dashboard",
      hoverToReveal: "Hover to reveal",
      gamesTitle: "5 Games ",
      gamesTech: "",
      viewLive: "view Live",
      viewCode: "view code",
    },
    tools: {
      badge: "Tools & Technologies",
      titleMain: "The tools I use,",
      titleAccent: " organized by domain.",
      domains: [
        {
          title: "Frontend",
          icon: Layout,
          accent: "sage",
          desc: "Interfaces, state, and styling",
          tools: [
            { name: "React", icon: Atom },
            { name: "Redux", icon: Boxes },
            { name: "Tailwind CSS", icon: PenTool },
          ],
        },
        {
          title: "Backend",
          icon: Server,
          accent: "sand",
          desc: "Servers, APIs, and databases",
          tools: [
            { name: "Node/Express", icon: Server },
            { name: "MongoDB", icon: Boxes },
          ],
        },
        {
          title: "Others",
          icon: Wrench,
          accent: "sage",
          desc: "Design, testing, and version control",
          tools: [
            { name: "Figma", icon: PenTool },
            { name: "Postman", icon: Wrench },
            { name: "GitHub", icon: GitBranch },
          ],
        },
      ],
    },
    contact: {
      badge: "Available for new projects",
      titleMain: "Let's build",
      titleAccent: "something great.",
      subtitle:
        "Have an idea, a project, or just want to say hello? I'd love to hear from you.",
      form: {
        nameLabel: "Your name",
        namePlaceholder: "Jane Doe",
        emailLabel: "Email",
        emailPlaceholder: "jane@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your project...",
        btnSending: "Message ready — opening your mail app",
        btnDefault: "Send message",
        btnSuccess: "sent !",
        subjectTemplate: "Portfolio inquiry from",
      },
      emailLabel: "Email",
      phoneLabel: "phone number",
      emailAddress: "hello@yamanhamed.dev",
      socialsLabel: "Find me on",
      socials: [
        {
          label: "GitHub",
          icon: Github,
          href: "https://github.com/yamanHamed",
        },
        {
          label: "LinkedIn",
          icon: Linkedin,
          href: "https://www.linkedin.com/in/yaman-hamed-819b113b5/",
        },
        { label: "Twitter", icon: Twitter, href: "https://x.com/yaman_hamed_" },
      ],
      infoBox:
        "Based in the Damascus-Syria. Ready for full or part time job and freelance.",
      footerText: "Yaman Hamed. Built with care.",
      backToTop: "Back to top",
    },
    caseStudy: {
      backToPortfolio: "Back to portfolio",
      aboutProject: "About the project",
      goals: "Project goals",
      problemSolved: "The problem it solves",
      preview: "Preview",
      interface: " A look at the interface.",
      technical: "Technical",
      howBuilt: " How it was built.",
      builtWith: "Built with",
      nextProject: "Next project",
    },
  },
  ar: {
    nav: {
      about: "عنّي",
      work: "أعمالي",
      tools: "الأدوات",
      contact: "التواصل",
      letsTalk: "تواصل معي",
      backToPortfolio: "العودة للرئيسية",
    },
    hero: {
      badge: "مطور ويب",
      titleFirst: "يمان",
      titleLast: "حامد",
      description:
        "أبني تطبيقات ويب متكاملة تجمع بين الواجهات المتقنة، التصاميم التفاعلية، والبنية الخلفية الموثوقة.",
      primaryCta: "استعرض أعمالي",
      secondaryCta: "عني",
    },
    about: {
      badge: "عني",
      headingPrefix: "أبني التطبيقات من مجرد ",
      headingIdea: "فكرة أولية",
      headingTo: " وحتى ",
      headingProduction: "المرحلة النهائية",
      paragraph1:
        "بدأت رحلتي في عالم التقنية من فضول بحت لمعرفة كيف تعمل البرمجيات من الداخل، وتحول هذا الشغف تدريجياً إلى تفرغ كامل لتطوير الويب.",
      paragraph2:
        "في هذه الرحلة، تعلمت الكثير ونلت ما لم أكن أتوقع الوصول إليه. مجرد التفكير في كيف أن البدء بلغة C++ وأساسيات حل المشكلات قادني اليوم إلى بناء الأنظمة، تصميم الواجهات، وبرمجة الواجهات الأمامية؛ يجعلني أتعلق بهذا المجال أكثر فأكثر وأستمر في تطوير نفسي فيه يوماً بعد يوم.",
      stats: {
        stat1Value: "+٣",
        stat1Label: "سنوات في البناء",
        stat2Value: "+٢٠",
        stat2Label: "مشروع مُنجز",
        stat3Value: "شامل",
        stat3Label: "تطوير متكامل",
      },
      pillars: {
        interactive: {
          title: "تصميم واجهات تفاعلية",
          desc: "صياغة واجهات سلسة وجذابة تتفاعل بذكاء وانسيابية مع كل حركة للمستخدم.",
        },
        responsive: {
          title: "بناء واجهات متجاوبة",
          desc: "هندسة واجهات مرنة وسهلة الاستخدام تتكيف بسلاسة من أصغر شاشة هاتف إلى أكبر شاشة عرض.",
        },
        backend: {
          title: "بناء أنظمة خلفية موثوقة",
          desc: "تطوير واجهات برمجة تطبيقات (APIs) قوية مع تدفق آمن للبيانات وبنية قابلة للتوسع.",
        },
      },
      coreRole: "مطور شامل",
    },
    projects: {
      badge: "أعمال مختارة",
      headingPrefix: "مشاريع متكاملة،",
      headingHighlight: " من قاعدة البيانات إلى واجهة المستخدم.",
      viewCaseStudy: "عرض دراسة الحالة",
      contactPrompt: "لديك مشروع في ذهنك؟",
      liveDashboard: "لوحة تحكم حية",
      hoverToReveal: "مرر لتكشف التفاصيل",
      gamesTitle: "٥ ألعاب·",
      gamesTech: "",
      viewLive: "الذهاب للموقع",
      viewCode: "عرض الكود  ",
    },
    tools: {
      badge: "الأدوات والتقنيات",
      titleMain: "الأدوات التي أستخدمها،",
      titleAccent: " مُقسّمة حسب المجال.",
      domains: [
        {
          title: "الواجهات الأمامية (frontend)",
          icon: Layout,
          accent: "sage",
          desc: "واجهات المستخدم، إدارة الحالة، والتنسيق",
          tools: [
            { name: "React", icon: Atom },
            { name: "Redux", icon: Boxes },
            { name: "Tailwind CSS", icon: PenTool },
          ],
        },
        {
          title: "الأنظمة الخلفية (backtend)",
          icon: Server,
          accent: "sand",
          desc: "الخوادم، واجهات البرمجة (APIs)، وقواعد البيانات",
          tools: [
            { name: "Node/Express", icon: Server },
            { name: "MongoDB", icon: Boxes },
          ],
        },
        {
          title: " ادوات و تقنيات اخرى",
          icon: Wrench,
          accent: "sage",
          desc: "التصميم، الاختبار، وإدارة الإصدارات",
          tools: [
            { name: "Figma", icon: PenTool },
            { name: "Postman", icon: Wrench },
            { name: "GitHub", icon: GitBranch },
          ],
        },
      ],
    },
    contact: {
      badge: "متاح لمشاريع جديدة",
      titleMain: "لنبنِ",
      titleAccent: "شيئاً رائعاً.",
      subtitle:
        "هل لديك فكرة، مشروع، أو ترغب فقط في إلقاء التحية؟ يسعدني جداً التواصل معك.",
      form: {
        nameLabel: "الاسم",
        namePlaceholder: "اسمك ",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "example@gmail.com",
        messageLabel: "الرسالة",
        messagePlaceholder: "أخبرني عن مشروعك...",
        btnSending: "الرسالة جاهزة — جاري فتح تطبيق البريد",
        btnDefault: "إرسال الرسالة",
        btnSuccess: "تم الإرسال !",
        subjectTemplate: "استفسار بخصوص العمل من",
      },
      emailLabel: "البريد الإلكتروني",
      phoneLabel: " رقم الهاتف المحمول",
      emailAddress: "yamanhamed200@gmail.com",
      socialsLabel: "تجدني على",
      socials: [
        {
          label: "GitHub",
          icon: Github,
          href: "https://github.com/yamanHamed",
        },
        {
          label: "LinkedIn",
          icon: Linkedin,
          href: "https://www.linkedin.com/in/yaman-hamed-819b113b5/",
        },
        { label: "Twitter", icon: Twitter, href: "https://x.com/yaman_hamed_" },
      ],
      infoBox: "مستقر في دمشق - سوريا و جاهز لدوام كامل او جزئي , او لعمل حر ",
      footerText: "يمان حامد. صُنع بعناية.",
      backToTop: "العودة للأعلى",
    },
    caseStudy: {
      backToPortfolio: "العودة إلى المعرض",
      aboutProject: "عن المشروع",
      goals: "أهداف المشروع",
      problemSolved: "المشكلة التي يحلها",
      preview: "معاينة الواجهة",
      interface: "نظرة على واجهات المشروع",
      technical: "التفاصيل التقنية",
      howBuilt: "كيف بني المشروع؟",
      builtWith: "تم بناؤه باستخدام",
      nextProject: "المشروع التالي",
    },
  },
};
