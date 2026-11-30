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
          "Plataforma completa para registrar carreras vistas, puntuar y reseñar Grandes Premios, crear listas y seguir calendarios.",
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
          "Plataforma colaborativa peer-to-peer para que estudiantes universitarios compartan apuntes y conecten entre asignaturas.",
        highlights: [
          "Finalista en la categoría Start-Up de los Premios Impulso 2025 (Parque Científico de la Universidad de Alicante).",
          "Desarrollo del producto y landing con Vue y Supabase enfocado en simplicidad y velocidad.",
        ],
        stack: ["Vue", "Supabase", "Product Design"],
      },
    ],
    education: [
      {
        degree: "Grado en Ingeniería Informática",
        institution: "Universidad de Alicante (UA)",
        period: "En curso",
        details:
          "Foco en Ingeniería del Software, Sistemas Distribuidos, bases de datos y arquitectura web.",
      },
    ],
    skills: [
      {
        category: "Frontend",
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
        category: "Systems & DevOps",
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
          "Full-stack platform to log watched races, rate and review Grands Prix, curate custom lists, and track event calendars.",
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
          "Collaborative peer-to-peer platform for university students to share study notes and connect across courses.",
        highlights: [
          "Start-Up Track Finalist at the Impulso Awards 2025 (Alicante Science Park).",
          "Built with Vue and Supabase with a focus on fast search and clean UX.",
        ],
        stack: ["Vue", "Supabase", "Product Design"],
      },
    ],
    education: [
      {
        degree: "B.Sc. in Computer Engineering",
        institution: "University of Alicante (UA)",
        period: "In progress",
        details:
          "Focus on Software Engineering, Distributed Systems, databases, and full-stack web architecture.",
      },
    ],
    skills: [
      {
        category: "Frontend",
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
        category: "Systems & DevOps",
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
        ],
      },
    ],
  },
};
