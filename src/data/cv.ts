import type { Locale } from "@/i18n/utils";

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface SkillGroup {
  category: string;
  accent: "violet" | "vermilion" | "lime";
  items: string[];
}

export interface FocusItem {
  code: string;
  title: string;
  detail: string;
}

export interface CvData {
  coreFocus: FocusItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  skills: SkillGroup[];
}

export const cvByLocale: Record<Locale, CvData> = {
  es: {
    coreFocus: [
      {
        code: "01",
        title: "Ingeniería Full-Stack",
        detail: "Vue 3, TypeScript, Spring Boot, PostgreSQL",
      },
      {
        code: "02",
        title: "Sistemas Distribuidos & APIs",
        detail: "Apache Kafka, Docker, REST, Sockets",
      },
      {
        code: "03",
        title: "Linux, Self-Hosting & FOSS",
        detail: "Entornos a medida, servicios propios y soberanía digital",
      },
      {
        code: "04",
        title: "Tooling & Automatización",
        detail: "CI/CD con GitHub Actions, Pandoc, LuaLaTeX",
      },
      {
        code: "05",
        title: "Motorsport & Preservación Digital",
        detail: "Construyendo RaceShelf y productos con comunidad real",
      },
    ],
    experience: [
      {
        role: "Creador & Full-Stack Engineer",
        company: "RaceShelf (TFG & Producto en producción)",
        period: "2025 — Actualidad",
        location: "Alicante · Remoto",
        summary:
          "Diseño, arquitectura y desarrollo end-to-end de la plataforma social para aficionados al motorsport (F1, MotoGP, WEC y más).",
        highlights: [
          "Aplicación web para registrar carreras vistas, puntuar y reseñar Grandes Premios, crear listas y seguir calendarios.",
          "Construida desde cero con Vue 3, TypeScript, Supabase, PostgreSQL y Tailwind CSS, evolucionando de TFG a producto de comunidad.",
        ],
        stack: [
          "Vue 3",
          "TypeScript",
          "Supabase",
          "PostgreSQL",
          "Tailwind CSS",
        ],
      },
      {
        role: "Co-creador & Frontend / Producto",
        company: "Use This Sheet · Finalista Premios Impulso 2025",
        period: "2025",
        location: "Parque Científico de Alicante",
        summary:
          "Plataforma universitaria sin anuncios para compartir apuntes de calidad, colaborar en proyectos y conectar talento estudiantil con empresas.",
        highlights: [
          "Finalista en la categoría Start-Up de los Premios Impulso 2025 (Parque Científico de la Universidad de Alicante).",
          "Desarrollo del producto y landing con Vue y Supabase enfocado en simplicidad y velocidad.",
        ],
        stack: ["Vue", "Supabase", "Product Design"],
      },
    ],
    education: [
      {
        degree: "Grado en Ingeniería Informática — Ingeniería del Software",
        institution: "UA · Universidad de Alicante / Universitat d'Alacant",
        period: "Sep 2022 — Actualidad",
        details:
          "En la recta final del grado, especializado en Ingeniería del Software, sistemas distribuidos, bases de datos y desarrollo web.",
      },
      {
        degree: "Doble Grado en Ingeniería Informática y ADE",
        institution: "UA · Universidad de Alicante / Universitat d'Alacant",
        period: "Sep 2021 — Jul 2022",
        details:
          "Primer curso en Informática, Administración y Dirección de Empresas y Economía antes de centrarme al 100 % en Ingeniería Informática.",
      },
    ],
    certifications: [
      {
        name: "C1 Advanced (CAE)",
        issuer: "Cambridge Assessment English",
      },
      {
        name: "ClickUp Expert",
        issuer: "ClickUp",
      },
    ],
    languages: [
      {
        name: "Español",
        level: "Nativo o bilingüe",
      },
      {
        name: "Inglés",
        level: "Competencia profesional completa (C1)",
      },
    ],
    skills: [
      {
        category: "Frontend & Diseño",
        accent: "violet",
        items: [
          "Vue 3",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "HTML5",
          "CSS3",
          "Figma",
        ],
      },
      {
        category: "Backend & Datos",
        accent: "vermilion",
        items: [
          "Java",
          "Spring Boot",
          "Python",
          "PostgreSQL",
          "MySQL",
          "Supabase",
          "PocketBase",
          "Laravel",
        ],
      },
      {
        category: "Sistemas, DevOps & Agile",
        accent: "lime",
        items: [
          "Linux",
          "Docker",
          "Apache Kafka",
          "REST APIs",
          "Sockets",
          "GitHub Actions",
          "Azure",
          "Git",
          "Metodologías ágiles",
        ],
      },
    ],
  },
  en: {
    coreFocus: [
      {
        code: "01",
        title: "Full-Stack Engineering",
        detail: "Vue 3, TypeScript, Spring Boot, PostgreSQL",
      },
      {
        code: "02",
        title: "Distributed Systems & APIs",
        detail: "Apache Kafka, Docker, REST, Sockets",
      },
      {
        code: "03",
        title: "Linux, Self-Hosting & FOSS",
        detail: "Daily-driving Linux, self-hosted services & digital ownership",
      },
      {
        code: "04",
        title: "Developer Tooling & Automation",
        detail: "CI/CD with GitHub Actions, Pandoc, LuaLaTeX",
      },
      {
        code: "05",
        title: "Motorsport & Digital Preservation",
        detail: "Building RaceShelf and community-driven software",
      },
    ],
    experience: [
      {
        role: "Creator & Full-Stack Engineer",
        company: "RaceShelf (B.Sc. Capstone & Live Product)",
        period: "2025 — Present",
        location: "Alicante · Remote",
        summary:
          "End-to-end design, architecture, and engineering of the social platform for motorsport fans across F1, MotoGP, WEC, and more.",
        highlights: [
          "Full-stack web app to log watched races, rate and review Grands Prix, curate custom lists, and track event calendars.",
          "Built from concept to production with Vue 3, TypeScript, Supabase, PostgreSQL, and Tailwind CSS.",
        ],
        stack: [
          "Vue 3",
          "TypeScript",
          "Supabase",
          "PostgreSQL",
          "Tailwind CSS",
        ],
      },
      {
        role: "Co-Creator & Product / Frontend",
        company: "Use This Sheet · Impulso Awards 2025 Finalist",
        period: "2025",
        location: "Alicante Science Park",
        summary:
          "Ad-free university platform to share quality study notes, collaborate on projects, and connect student talent with companies.",
        highlights: [
          "Start-Up Track Finalist at the Impulso Awards 2025 (Alicante Science Park).",
          "Built with Vue and Supabase with a focus on fast search and clean UX.",
        ],
        stack: ["Vue", "Supabase", "Product Design"],
      },
    ],
    education: [
      {
        degree: "Degree in Computer Engineering — Software Engineering",
        institution: "UA · University of Alicante / Universitat d'Alacant",
        period: "Sep 2022 — Present",
        details:
          "In the final stretch of the degree, specializing in Software Engineering, distributed systems, databases, and web development.",
      },
      {
        degree: "Double Degree in Computer Engineering & Business Management",
        institution: "UA · University of Alicante / Universitat d'Alacant",
        period: "Sep 2021 — Jul 2022",
        details:
          "First year across Computer Science, Business, and Economics before focusing full-time on Computer Engineering.",
      },
    ],
    certifications: [
      {
        name: "C1 Advanced (CAE)",
        issuer: "Cambridge Assessment English",
      },
      {
        name: "ClickUp Expert",
        issuer: "ClickUp",
      },
    ],
    languages: [
      {
        name: "Spanish",
        level: "Native or Bilingual",
      },
      {
        name: "English",
        level: "Full Professional (C1)",
      },
    ],
    skills: [
      {
        category: "Frontend & Design",
        accent: "violet",
        items: [
          "Vue 3",
          "TypeScript",
          "JavaScript",
          "Tailwind CSS",
          "HTML5",
          "CSS3",
          "Figma",
        ],
      },
      {
        category: "Backend & Data",
        accent: "vermilion",
        items: [
          "Java",
          "Spring Boot",
          "Python",
          "PostgreSQL",
          "MySQL",
          "Supabase",
          "PocketBase",
          "Laravel",
        ],
      },
      {
        category: "Systems, DevOps & Agile",
        accent: "lime",
        items: [
          "Linux",
          "Docker",
          "Apache Kafka",
          "REST APIs",
          "Sockets",
          "GitHub Actions",
          "Azure",
          "Git",
          "Agile Methodologies",
        ],
      },
    ],
  },
};
