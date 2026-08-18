import { useLanguage } from "@/context/LanguageContext";
import type { LucideIcon } from "lucide-react";
import { Dumbbell, Users, Gamepad2 } from "lucide-react";

import socials from "../assets/socials.png";
import socialsImage1 from "../assets/socials-image-1.png";
import socialsImage2 from "../assets/socials-image-2.png";
import socialsImage3 from "../assets/socials-image-3.png";
import socialsImage4 from "../assets/socials-image-4.png";

import gymGuide from "../assets/gym-guide.png";
import gymGuideImag1 from "../assets/gym-guide-laptop-1.png";
import gymGuideImag2 from "../assets/gym-guide-laptop-2.png";
import gymGuideImag3 from "../assets/gym-guide-laptop-3.png";
import gymGuideImag4 from "../assets/gym-guide-mobile.jpg";

import gamesHub from "../assets/games-hub.png";
import gamesHubImage1 from "../assets/games-hub-1.png";
import gamesHubImage2 from "../assets/games-hub-2.png";
import gamesHubImage3 from "../assets/games-hub-3.png";
import gamesHubImage4 from "../assets/games-hub-4.png";

export type GalleryImage = {
  url: string;
  alt: string;
  caption: string;
  treatment: "browser" | "floating" | "fullbleed" | "mobile";
};

export type TechHighlight = {
  title: string;
  desc: string;
};

export type Project = {
  slug: string;
  index: string;
  liveUrl?: string;
  githubUrl?: string;
  tagline: string;
  category: string;
  accent: string;
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  alt: string;
  icon: LucideIcon;
  overview: string;
  goals: string[];
  problemSolved: string;
  gallery: GalleryImage[];
  techHighlights: TechHighlight[];
  devNarrative: string;
  feature: "floating-viewport" | "motion-mask" | "hover-reveal";
};

// 1. English Localized Projects Data (enProjects)
export const enProjects: Project[] = [
  {
    slug: "gym-guide",
    index: "01",
    liveUrl: "https://gym-guide-five.vercel.app",
    githubUrl: "https://github.com/YamanHamed/gym-guide",
    title: "Gym Guide",
    category: "fitness guide platform",
    tagline: "Fitness guide for gym beginners",
    description:
      "A fitness platform built to solve my own early struggles with working out. It provides structured exercises, workout splits, practical tips, and an AI coach assistant all in one place.",
    highlights: [
      "Custom admin dashboard",
      "Workouts and exercises library",
      "AI chat bot for fitness guidance and tips",
    ],
    tags: ["React", "Redux", "Express/Node.js", "MongoDB"],
    image: gymGuide,
    alt: "Well-equipped indoor gym with kettlebells and weights",
    accent: "sage",
    feature: "floating-viewport",
    icon: Dumbbell,

    overview:
      "Gym Guide is a full-stack platform inspired by my own experience. When I first started working out, I couldn't find a structured place that collected all the essential information I needed. Later on, I wanted to share the project with a friend so they could control the exercises and training splits. That requirement forced me to expand the scope entirely, pushing me to build a custom admin dashboard that controls the whole website",
    goals: [
      "Guiding beginner gym goers to understand what they are doing, rather than blindly imitating others",
      "Developing my backend and frontend skills",
    ],
    problemSolved:
      "When I started going to the gym, I was completely lost and couldn't find a good platform to guide me. I built this project to solve that exact problem. This guide is tailored for gym beginners, avoiding unnecessary complex muscular anatomy and common unscientific fitness mistakes.",
    gallery: [
      {
        url: gymGuideImag1,
        alt: "Tablet showing a web analytics dashboard with graphs",
        caption: "customized splits, exercises library with practical tips",
        treatment: "browser",
      },
      {
        url: gymGuideImag2,
        alt: "Neat arrangement of heavy dumbbells on a gym rack",
        caption: "Simple anatomy diagrams",
        treatment: "floating",
      },
      {
        url: gymGuideImag3,
        alt: "Laptop showcasing data analytics and graphs",
        caption: "Customized admin dashboard",
        treatment: "fullbleed",
      },
      {
        url: gymGuideImag4,
        alt: "Chrome dumbbells on a gym rack",
        caption: "AI coach assistant",
        treatment: "floating",
      },
    ],
    devNarrative:
      "I started by designing the data model in MongoDB, then built the Express REST API. Because I needed my friend to be able to manage the app's content, I had to figure out how to separate admin permissions from regular users, turning the website into a multi-role application. That presented a great challenge: understanding what, how, when, where, and why every single action occurs. I consider this project a great opportunity to understand how real-world applications function — from backend authentication and authorization to frontend state management and role-based UI customization.",
    techHighlights: [
      {
        title: "React, Redux & Tailwind",
        desc: "Built the user interface and the custom admin dashboard. Used Redux to manage global state and Tailwind CSS to ensure full responsiveness across mobile devices in the gym.",
      },
      {
        title: "Express & Node.js",
        desc: "Created the backend logic from scratch. Built a secure REST API to handle user authentication and separate admin controls from regular user access.",
      },
      {
        title: "MongoDB",
        desc: "Designed the database schema to store and organize all platform data, including user profiles, training splits, and the exercise library.",
      },
      {
        title: "AI Integration",
        desc: "Integrated an AI chatbot to act as a virtual coach, answering questions and providing fitness guidance to users directly within the app.",
      },
    ],
  },
  {
    slug: "social-media-app",
    index: "02",
    liveUrl: "https://socials-nine-iota.vercel.app/",
    githubUrl: "https://github.com/YamanHamed/socials",
    title: "Socials",
    category: "social media platform",
    tagline: "Social media web application",
    description:
      "A social media platform built specifically to practice React, interact with external RESTful APIs, and utilize component styling frameworks like Bootstrap.",
    highlights: ["Interactive social feed & dynamic posts"],
    tags: ["React", "Bootstrap"],
    image: socials,
    alt: "Wooden figures in a network pattern symbolizing communication",
    accent: "sand",
    feature: "motion-mask",
    icon: Users,

    overview:
      "This is a practical project I built to gain confidence with React and API integration. Instead of writing the backend logic myself, I connected the frontend to an external REST API provided by Tarmeez Academy for their JavaScript course final project. This project was a major milestone for me in mastering web requests and API communication.",
    goals: [
      "Practice building a dynamic React frontend from scratch",
      "Integrating and communicating effectively with a pre-built external API",
    ],
    problemSolved: "",
    gallery: [
      {
        url: socialsImage1,
        alt: "Smartphone displaying social media icons held in a hand",
        caption: "Activity feed with real-time updates",
        treatment: "browser",
      },
      {
        url: socialsImage2,
        alt: "Close-up of hands texting on a smartphone",
        caption: "interacting with posts",
        treatment: "floating",
      },
      {
        url: socialsImage3,
        alt: "Social media app icons on a smartphone screen",
        caption: "surfing the comunity posts",
        treatment: "fullbleed",
      },
      {
        url: socialsImage4,
        alt: "Social media icons on a smartphone screen",
        caption: "creating posts andinteracting with the comunity",
        treatment: "floating",
      },
    ],
    devNarrative:
      "My core focus was entirely on the frontend architecture. I dived deep into state management concepts like state mutation, cache invalidation, optimistic updates, and maintaining a single source of truth. Building this project without external state management libraries forced me to understand underlying mechanics. Beyond state, the key value was stepping outside the browser and handling HTTP network communication.",
    techHighlights: [
      {
        title: "React",
        desc: "Built the entire frontend interface, breaking the platform down into reusable components to keep the code modular and organized.",
      },
      {
        title: "API Integration",
        desc: "Connected the UI to the Tarmeez Academy backend to handle user authentication, post creation, and dynamic feed updates.",
      },
      {
        title: "Bootstrap",
        desc: "Used to rapidly style the application and ensure responsive layouts across both mobile and desktop viewports.",
      },
    ],
  },
  {
    slug: "five-game-hub",
    index: "03",
    liveUrl: "https://yamanhamed.github.io/games-hub/",
    githubUrl: "https://github.com/YamanHamed/games-hub",
    title: "Games Hub",
    category: "Interactive Web hub",
    tagline: "5 classic arcade games",
    description:
      "My very first programming project. A collection of five browser-based games built to practice essential programming principles in a visual way.",
    highlights: [
      "Five classic arcade games",
      "Flappy Bird, Snake, 2048, and more",
    ],
    tags: ["JavaScript", "HTML", "CSS"],
    image: gamesHub,
    alt: "Colorful vintage arcade machine with glowing buttons",
    accent: "sage",
    feature: "hover-reveal",
    icon: Gamepad2,

    overview:
      "This was the very first project I built. Wanting a break from terminal-based C++ programs, I built a project where I could visualize code in real-time. I developed five browser games and bundled them into one hub. It was a practical exploration of DOM manipulation, event handling, and conditional execution.",
    goals: [
      "Move away from terminal output to build interactive web interfaces",
      "Practice core programming concepts like loops, arrays, and conditional logic",
    ],
    problemSolved: "",
    gallery: [
      {
        url: gamesHubImage2,
        alt: "Colorful vintage arcade machine with glowing buttons",
        caption: "Game hub landing & navigation",
        treatment: "browser",
      },
      {
        url: gamesHubImage1,
        alt: "Chess pieces lined up on a wooden board",
        caption: "5 games made from scratch",
        treatment: "floating",
      },
      {
        url: gamesHubImage3,
        alt: "Vibrant arcade joystick and buttons",
        caption: "snake game",
        treatment: "fullbleed",
      },
      {
        url: gamesHubImage4,
        alt: "Vintage arcade machine control panel",
        caption: "flappy bird game",
        treatment: "floating",
      },
    ],
    devNarrative:
      "As my introduction to web development, I deliberately avoided frontend frameworks. I focused on pure Vanilla JavaScript to master underlying concepts, utilizing querySelector for DOM selection and addEventListener to capture input events. It served as a bridge from terminal execution to interactive web applications.",
    techHighlights: [
      {
        title: "JavaScript",
        desc: "Handled game state logic, score tracking, and user inputs completely from scratch without external dependencies.",
      },
      {
        title: "HTML",
        desc: "Constructed the semantic structure and layout for individual games and the main selection hub.",
      },
      {
        title: "CSS",
        desc: "Styled game assets and added visual state transitions to create clear, interactive user feedback.",
      },
    ],
  },
];

export const arProjects: Project[] = [
  {
    slug: "gym-guide",
    index: "01",
    liveUrl: "https://gym-guide-five.vercel.app",
    githubUrl: "https://github.com/YamanHamed/gym-guide",
    title: "Gym Guide",
    category: "منصة دليل لياقة بدنية",
    tagline: "دليل لياقة بدنية للمبتدئين في الجيم",
    description:
      "منصة لياقة بدنية بنيتها لحل التحديات التي واجهتني في بداياتي مع التمارين. توفر تماريناً منظمة، وجداول تدريبية (Workout Splits)، ونصائح عملية، بالإضافة إلى مدرب ذكاء اصطناعي (AI Coach) في مكان واحد.",
    highlights: [
      "لوحة تحكم إدارية مخصصة (Custom Admin Dashboard)",
      "مكتبة شاملة للتمارين وجداول التدريب",
      "شات بوت ذكاء اصطناعي (AI Chatbot) للإرشاد والنصائح الرياضية",
    ],
    tags: ["React", "Redux", "Express/Node.js", "MongoDB"],
    image: gymGuide,
    alt: "صالة ألعاب رياضية مغلقة ومجهزة بأوزان وكتل كيتل بيل",
    accent: "sage",
    feature: "floating-viewport",
    icon: Dumbbell,

    overview:
      "منصة Gym Guide هي مشروع متكامل (Full-stack) مستوحى من تجربتي الشخصية. عندما بدأت الذهاب للجيم، لم أجد مكاناً واحداً منظماً يجمع كل المعلومات الأساسية التي أحتاجها. لاحقاً، أردت مشاركة المشروع مع صديق ليتمكن من إدارة التمارين والجداول التدريبية، مما دفعني لتوسيع نطاق المشروع بالكامل وبناء لوحة تحكم إدارية (Admin Dashboard) تتحكم بكامل بيانات الموقع ",
    goals: [
      "إرشاد المبتدئين في الجيم لفهم ما يفعلونه بدلاً من التقليد الأعمى",
      "تطوير مهاراتي في برمجة الـ Backend والـ Frontend",
    ],
    problemSolved:
      "عندما بدأت الذهاب إلى الجيم، كنت مشتتاً ولم أجد منصة متكاملة توجهني. بنيت هذا المشروع لحل هذه المشكلة تحديداً. تم إعداد هذا الدليل خصيصاً للمبتدئين، مع تجنب التعقيدات التشريحية غير الضرورية والأخطاء الشائعة غير العلمية.",
    gallery: [
      {
        url: gymGuideImag1,
        alt: "شاشة جهاز لوحي تعرض لوحة تحكم وإحصائيات ويب",
        caption: "لوحة تحكم أدمن مع إحصائيات مباشرة",
        treatment: "browser",
      },
      {
        url: gymGuideImag2,
        alt: "مجموعة من الأوزان مرتبة في الجيم",
        caption: "رسومات بسيطة لتوضيح التشريح العضلي",
        treatment: "floating",
      },
      {
        url: gymGuideImag3,
        alt: "كمبيوتر محمول يعرض تحليلات وبيانات",
        caption: "لوحة تحكم مخصصة للموقع باكمله",
        treatment: "fullbleed",
      },
      {
        url: gymGuideImag4,
        alt: "أوزان كروم على رف التمارين",
        caption: "مساعد رياضي بالذكاء الصناعي",
        treatment: "floating",
      },
    ],
    devNarrative:
      "بدأت بتصميم نموذج البيانات (Data Model) في MongoDB، ثم بنيت الـ REST API باستخدام Express. ولأنني أردت إتاحة إدارة محتوى التطبيق لصديقي، كان عليّ فصل صلاحيات الأدمن عن المستخدمين العاديين، مما حول الموقع إلى تطبيق متعدد الأدوار (Multi-role). شكل ذلك تحدياً ممتازاً لفهم ماذا وكيف ومتى ولماذا تتم كل عملية داخل النظام. أعتبر هذا المشروع فرصة رائعة لفهم كيفية عمل التطبيقات الحقيقية — بدءاً من المصادقة (Authentication) والصلاحيات (Authorization) في الـ Backend، وصولاً إلى إدارة الحالة (State Management) وتخصيص الواجهات في الـ Frontend.",
    techHighlights: [
      {
        title: "React, Redux & Tailwind",
        desc: "بناء واجهة المستخدم ولوحة التحكم الإدارية. استخدام Redux لإدارة الحالة العامة (Global State) وTailwind CSS لضمان التجاوب الكامل على الهواتف داخل الجيم.",
      },
      {
        title: "Express & Node.js",
        desc: "كتابة منطق الـ Backend من الصفر وبناء REST API آمن لمعالجة مصادقة المستخدمين وفصل صلاحيات الأدمن عن المستخدمين العاديين.",
      },
      {
        title: "MongoDB",
        desc: "تصميم مخطط قاعدة البيانات (Database Schema) لتخزين وتنظيم جميع بيانات المنصة، بما في ذلك حسابات المستخدمين، الجداول التدريبية، ومكتبة التمارين.",
      },
      {
        title: "AI Integration",
        desc: "دمج شات بوت يعمل بالذكاء الاصطناعي ليكون بمثابة مدرب افتراضي يجيب على الاستفسارات ويوفر الإرشادات الرياضية مباشرة داخل التطبيق.",
      },
    ],
  },
  {
    slug: "social-media-app",
    index: "02",
    liveUrl: "https://socials-nine-iota.vercel.app/",
    githubUrl: "https://github.com/YamanHamed/socials",
    title: "Socials",
    category: "منصة تواصل اجتماعي",
    tagline: "تطبيق ويب للتواصل الاجتماعي",
    description:
      "تطبيق تواصل اجتماعي بنيته خصيصاً لممارسة React، والتعامل مع واجهات البرمجة الخارجية (RESTful APIs)، واستخدام إطارات تنسيق المكونات مثل Bootstrap.",
    highlights: ["خلاصة منشورات تفاعلية (Interactive Feed) وبوستات ديناميكية"],
    tags: ["React", "Bootstrap"],
    image: socials,
    alt: "مجسمات خشبية في شبكة تواصل ترمز للاتصال",
    accent: "sand",
    feature: "motion-mask",
    icon: Users,

    overview:
      "مشروع عملي بنيته لاكتساب الخبرة والثقة في التعامل مع React والربط مع الـ APIs. بدلاً من كتابة الـ Backend بنفسي، قمت بربط الـ Frontend بـ REST API خارجي مقدم من أكاديمية ترميز (Tarmeez Academy) في المشروع النهائي لدورة JavaScript. كان هذا المشروع محطة أساسية لي لإتقان طلبات الويب (Web Requests) والتواصل مع الـ APIs.",
    goals: [
      "ممارسة بناء واجهة React ديناميكية من الصفر",
      "الربط والتواصل الفعال مع REST API خارجي جاهز",
    ],
    problemSolved: "",
    gallery: [
      {
        url: socialsImage1,
        alt: "هاتف ذكي يعرض أيقونات تواصل الاجتماعي",
        caption: "خلاصة الأنشطة والمنشورات",
        treatment: "browser",
      },
      {
        url: socialsImage2,
        alt: "أيدي تكتب رسالة على هاتف ذكي",
        caption: "التفاعل مع المنشورات",
        treatment: "floating",
      },
      {
        url: socialsImage3,
        alt: "أيقونات تطبيقات التواصل على شاشة هاتف",
        caption: "تصفح منشورات مجتمع التطبيق",
        treatment: "fullbleed",
      },
      {
        url: socialsImage4,
        alt: "شاشة هاتف تعرض إشعارات",
        caption: "انشاء منشورات للاندماج مع المجتمع في التطبيق",
        treatment: "floating",
      },
    ],
    devNarrative:
      "كان تركيزي الأساسي منصباً بالكامل على هيكلية الـ Frontend. تعمقت في مفاهيم إدارة الحالة (State Management) مثل تعديل الحالة (State Mutation)، إلغاء التخزين المؤقت (Cache Invalidation)، التحديثات التفاؤلية (Optimistic Updates)، والحفاظ على مصدر واحد للحقيقة (Single Source of Truth). بناء هذا المشروع بدون مكتبات خارجية لإدارة الحالة أجبرني على فهم الآليات البرمجية الكامنة خلفها. وإلى جانب إدارة الحالة، كانت الفائدة الأكبر هي الخروج عن نطاق المتصفح والتعامل مع بروتوكولات التواصل عبر شبكة HTTP.",
    techHighlights: [
      {
        title: "React",
        desc: "بناء واجهة المستخدم بالكامل وتقسيم المنصة إلى مكونات معاد استخدامها (Reusable Components) للحفاظ على نظافة وهيكلية الكود.",
      },
      {
        title: "API Integration",
        desc: "ربط الواجهة بالـ Backend الخاص بأكاديمية ترميز للتعامل مع تسجيل الدخول، إنشاء المنشورات، وتحديث البيانات ديناميكياً.",
      },
      {
        title: "Bootstrap",
        desc: "استخدامه لتنسيق التطبيق بسرعة وضمان تجاوب التصميم (Responsive) على مختلف الشاشات والهواتف.",
      },
    ],
  },
  {
    slug: "five-game-hub",
    index: "03",
    liveUrl: "https://yamanhamed.github.io/games-hub/",
    githubUrl: "https://github.com/YamanHamed/games-hub",
    title: "Games Hub",
    category: "مركز ألعاب تفاعلي",
    tagline: "5 ألعاب أركيد كلاسيكية",
    description:
      "أول مشروع برمجي قمت ببنائه على الإطلاق. مجموعة من 5 ألعاب متصفح بنيتها لتطبيق أساسيات البرمجة وتجسيد مفاهيمها بشكل بصري تفاعلي.",
    highlights: [
      "خمس ألعاب أركيد كلاسيكية",
      "Flappy Bird، Snake، 2048، وغيرها",
    ],
    tags: ["JavaScript", "HTML", "CSS"],
    image: gamesHub,
    alt: "آلة أركيد كلاسيكية ملونة مع أزرار مضيئة",
    accent: "sage",
    feature: "hover-reveal",
    icon: Gamepad2,

    overview:
      "كان هذا أول مشروع أبنيه في مسيرتي. رغبةً مني في أخذ استراحة من برامج C++ القائمة على الشاشة السوداء (Terminal)، أردت بناء مشروع أستطيع من خلاله رؤية نتائج الكود بشكل بصري ومباشر. طوّرت خمس ألعاب متصفح وجمعتها في مركز واحد. كان هذا المشروع استكشافاً عملياً للتعامل مع عناصر الصفحة (DOM Manipulation)، معالجة الأحداث (Event Handling)، والشروط والمنطق البرمجي (Conditional Execution).",
    goals: [
      "الخروج من مخرجات الشاشة السوداء (Terminal) إلى بناء واجهات ويب تفاعلية",
      "ممارسة المفاهيم البرمجية الأساسية مثل الحلقات (Loops)، المصفوفات (Arrays)، والشروط (Conditional Logic)",
    ],
    problemSolved: "",
    gallery: [
      {
        url: gamesHubImage2,
        alt: "آلة أركيد كلاسيكية ملونة مع أزرار مضيئة",
        caption: "الصفحة الرئيسية لمركز الألعاب والتنقل",
        treatment: "browser",
      },
      {
        url: gamesHubImage1,
        alt: "قطع شطرنج مرتبة على لوحة خشبية",
        caption: "5 العاب مصصمة من الصفر ",
        treatment: "floating",
      },
      {
        url: gamesHubImage3,
        alt: "مقبض أركيد ملون وأزرار تحكم",
        caption: "لعبة الثعبان",
        treatment: "fullbleed",
      },
      {
        url: gamesHubImage4,
        alt: "لوحة تحكم آلة أركيد قديمة",
        caption: "flappy bird game",
        treatment: "floating",
      },
    ],
    devNarrative:
      "كمدخل لي في عالم تطوير الويب، تجنبت أطر العمل (Frameworks) عن قصد. ركّزت على لغة JavaScript الصافية (Vanilla JS) لإتقان المفاهيم الأساسية، مستخدماً querySelector لتحديد عناصر الـ DOM و addEventListener لالتقاط تفاعلات المستخدم. شكل هذا المشروع جسراً ينقلني من تنفيذ البرامج على الـ Terminal إلى بناء تطبيقات ويب تفاعلية.",
    techHighlights: [
      {
        title: "JavaScript",
        desc: "معالجة منطق اللعبة، تتبع النقاط، وتفاعلات المستخدم بالكامل من الصفر دون الاعتماد على أي مكتبات خارجية.",
      },
      {
        title: "HTML",
        desc: "بناء الهيكلية الدلالية (Semantic Structure) والتخطيط لكل لعبة وللمركز الرئيسي.",
      },
      {
        title: "CSS",
        desc: "تنسيق أشكال الألعاب وإضافة الانتقالات البصرية لإعطاء استجابة تفاعلية واضحة للمستخدم.",
      },
    ],
  },
];

// 3. Dynamic Localized Projects Hook & Helpers
export function useProjects() {
  const { language } = useLanguage();
  const projects = language === "ar" ? arProjects : enProjects;

  const getProjectBySlug = (slug: string): Project | undefined => {
    return projects.find((p) => p.slug === slug);
  };

  const getNextProject = (currentSlug: string): Project | null => {
    const currentIndex = projects.findIndex((p) => p.slug === currentSlug);
    if (currentIndex === -1) return null;
    const nextIndex = (currentIndex + 1) % projects.length;
    return projects[nextIndex];
  };

  return { projects, getProjectBySlug, getNextProject };
}
