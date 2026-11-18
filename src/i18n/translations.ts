import { TabId } from "@/src/tabs";
export type Language = "en" | "de";
type TabTranslations = Record<TabId, string>;

export const translations = {

  en: {     
      tabs: {
      about: "About Me",
      courses: "Courses",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
    } satisfies TabTranslations,

    about: {
      title: "About Me",

      detailsTitle: "Details",
      details: `
      Hello! My name is Tiago Matias, currently 29 years old.
      I am a software engineer with a passion for technology and programming.
      I live in Vienna - Austria, I spend my free time meeting friends,
      creating music, or building fun and useful projects.
      `,

      languagesTitle: "Languages",
      languages: `
      I am fluent in English and Portuguese. I also have a basic understanding of Spanish and German.
      `,

      hobbiesTitle: "Hobbies",
      hobbies: `
      In my free time, I enjoy working out at the gym, playing video games, and watching movies.
      I also like attending festivals and concerts, as well as hiking and spending time exploring nature.
      `,

      softSkillsTitle: "Soft Skills",
      softSkills: `
      Team-Leadership, Team-building, problem-solving, client-support are my strongest soft skills.
      Developed these skills through eight years of experience as a Supervisor and key client contact at RGIS,
      working across multiple countries, including Portugal, Spain, Austria, and the United States.
      `,
      },

    courses: {
      title: "Courses",

      completedTitle: "Completed Courses",
    course1: {
      title: "Bachelor's Degree in Software Engineering",
      institution: "Universidade Autónoma de Lisboa - 2026",
      description:`
      Completed a 3-year program focused on software development, programming, databases and modern technologies.
      Designed and built various projects using SQL, Dockers, Websites and other languages.
      `
      },

      certificationsTitle: "Certifications",
        certifications: "Bachelor's Degree in Software Engineering",
        downloadCertificate: "Download certificate",

    learningTitle: "Currently Learning",
    learning:
      "Technologies, frameworks or subjects that I am currently studying.",
      },

      projects: {
  title: "Projects",

      items: [
        {
          title: "Multi-Agent Path Finding",
          description: `
            Multi-agent navigation simulator for logistics environments, developed to study the **Multi-Agent Path Finding (MAPF)** 
            problem on a 2D grid with multiple robots, static obstacles, temporary dynamic obstacles, conflict resolution, 
            and experimental evaluation.
          `
        },
        {
          title: "Company Website",
          description: `
            A website I designed and developed for my father's home renovation business. 
            With over 30 years of experience in residential remodeling, the goal was to create an online presence that showcases his services, 
            highlights his experience, and helps potential customers discover the business and get in touch.
          `
        },
      ],
    },
      
    experience: {
      title: "Experience",

      companies: [
        {
          name: "RGIS",
          shortName: "RGIS",
          totalPeriod: "Full-time · 2018 · (8 years)",

          roles: [
            {
              title: "International Supervisor & Training Support",
              period: "Feb 2026 — Apr 2026",
              location: "Charlotte, North Carolina, United States",

              description: `
              Selected by the company for an international assignment in the United States.
              Provided training, supported knowledge transfer and contributed to the development of the local team.
              Worked closely with colleagues from different locations to improve processes, share best practices and strengthen team capabilities.
              `,

              skills: [
                "Training",
                "Leadership",
                "International Collaboration",
                "Problem Solving",
              ],
            },

            {
              title: "Team Leader / Inventory Supervisor",
              period: "Sep 2019 — Present",
              location: "Lisbon, Portugal",

              description: `
              Preparation and organization of inventories.
              Training and coordination of teams.
              Strong knowledge of the company's software and procedures.
              Implementation of client-specific processes.
              `,

              skills: [
                "Leadership",
                "Team Building",
                "Training",
                "Operations",
              ],
            },

            {
              title: "Project Leader",
              period: "Sep 2022 — Apr 2025",
              location: "Lisbon, Portugal",

              description: `
              Providing feedback and improving service quality.
              Direct client contact.
              Planning schedules and coordinating teams.
              Client support and operational follow-up.
              `,

              skills: [
                "Client Support",
                "Team Management",
                "Communication",
                "Planning",
              ],
            },

            {
              title: "Stock Auditor",
              period: "May 2018 — Sep 2019",
              location: "Lisbon, Portugal",

              description: `
              Performed stock counting across different commercial environments with a strong focus on accuracy and efficiency.
              Worked productively under time-sensitive conditions while maintaining reliable inventory data.
              `,

              skills: [
                "Accuracy",
                "Productivity",
                "Teamwork",
              ],
            },
          ],
        },
      ],
      },

    skills: {
      title: "Skills",

      programming: {
        title: "Programming",
        items: [
          "TypeScript",
          "Python",
          "SQL",
        ],
      },

      web: {
        title: "Web Development",
        items: [
          "React",
          "Next.js",
          "HTML",
          "CSS",
          "Tailwind CSS",
        ],
      },

      backend: {
        title: "Backend & Databases",
        items: [
          "Node.js",
          "REST APIs",
          "PostgreSQL",
          "SQL Server",
          "MySQL",
          "Microsoft Access",
        ],
      },

      tools: {
        title: "Tools & DevOps",
        items: [
          "Git",
          "GitHub",
          "Docker",
          "VS Code",
          "Excel",
          "Power BI",
        ],
      },
      },

    contact: {
      title: "Contact",

      status: "Open to opportunities",
      heading: "Let's connect.",
      description: "I'm always open to interesting projects or new ideas. Keep learning.",

      email: {
        label: "Email",
        value: "tiagomattias@outlook.pt",
      },

      linkedin: {
        label: "LinkedIn",
        value: "Tiago Matias",
        url: "https://www.linkedin.com/in/tiagomattias/",
      },

      github: {
        label: "GitHub",
        value: "hiamatias",
        url: "https://github.com/hiamatias",
      },

      instagram: {
        label: "Instagram",
        value: "@tiagomattias",
        url: "https://www.instagram.com/tiagomattias/",
      },

      location: {
        label: "Location",
        value: "Vienna, Austria",
      },

      downloadCV: "Download CV",
      },
  },

  de: {
      tabs: {
      about: "Über mich",
      courses: "Kurse",
      projects: "Projekte",
      experience: "Berufserfahrung",
      skills: "Kenntnisse",
      contact: "Kontakt",
    } satisfies TabTranslations,
    
    about: {
      title: "Über mich",

      detailsTitle: "Details",
      details: `
      Hallo! Mein Name ist Tiago Matias und ich bin 29 Jahre alt.
      Ich bin Softwareentwickler und begeistere mich für Technologie und Programmierung.
      Ich lebe in Wien und verbringe meine Freizeit mit Freunden, Musik und eigenen Projekten.
      `,

      languagesTitle: "Sprachen",
      languages: `
      Ich spreche fließend Englisch und Portugiesisch. Außerdem verfüge ich über Grundkenntnisse in Spanisch und Deutsch.
      `,

      hobbiesTitle: "Hobbys",
      hobbies: `
      In meiner Freizeit gehe ich gerne ins Fitnessstudio, spiele Videospiele und schaue Filme.
      Außerdem besuche ich gerne Konzerte, gehe wandern und verbringe Zeit damit, die Natur zu erkunden.
      `,

      softSkillsTitle: "Soziale Kompetenzen",
      softSkills: `
        Teamführung, Problemlösung und Kundenbetreuung gehören zu meinen größten Stärken.
        Diese Fähigkeiten habe ich durch acht Jahre Erfahrung als Supervisor und zentraler Ansprechpartner für wichtige Kunden bei RGIS entwickelt,
        wobei ich in mehreren Ländern tätig war, darunter Portugal, Spanien, Österreich und die Vereinigten Staaten.
            `,
      },
  
    courses: {
      title: "Kurse",

      completedTitle: "Abgeschlossene Kurse",

      course1: {
        title: "Bachelorabschluss in Software Engineering",
        institution: "Universidade Autónoma de Lisboa - 2026",
        description:
          `Absolvierte ein dreijähriges Studium mit Schwerpunkt auf Softwareentwicklung, Programmierung, Datenbanken und modernen Technologien.
          Entwarf und entwickelte verschiedene Projekte mit SQL, Docker, Webtechnologien und weiteren Programmiersprachen.",`
      },

      certificationsTitle: "Zertifikate",
        certifications: "Bachelorabschluss in Software Engineering",
        downloadCertificate: "Zertifikat herunterladen",

      learningTitle: "Aktuell lerne ich",
      learning:
        "Technologien, Frameworks oder Themen, mit denen ich mich derzeit beschäftige.",
      },

    projects: {
    title: "Projekte",
      items: [
        {
          title: "Multi-Agenten-Navigationssimulator",
          description:`
            Multi-Agenten-Navigationssimulator für Logistikumgebungen, entwickelt zur Untersuchung des Problems **Multi-Agent Path Finding 
            (MAPF)** auf einem 2D-Raster mit mehreren Robotern, statischen Hindernissen, temporären dynamischen Hindernissen, 
            Konfliktlösung und experimenteller Auswertung.
            `,
        },
        {
          title: "Firmenwebsite",
          description: `
            Eine Website, die ich für das Renovierungsunternehmen meines Vaters entworfen und entwickelt habe. 
            Mit über 30 Jahren Erfahrung in der Renovierung von Häusern und Wohnungen war das Ziel, 
            eine Online-Präsenz zu schaffen, die seine Dienstleistungen und Erfahrung präsentiert und es potenziellen Kunden erleichtert, 
            das Unternehmen zu finden und Kontakt aufzunehmen.
          `
        },
      ],
      },

    experience: {
    title: "Berufserfahrung",

    companies: [
      {
        name: "RGIS",
        shortName: "RGIS",
        totalPeriod: "Vollzeit · 2018 · 8 Jahre",

        roles: [
          {
            title: "International Supervisor & Training Support",
            period: "Feb. 2026 — Apr. 2026",
            location: "Charlotte, North Carolina, United States",

            description: `
            Vom Unternehmen für einen internationalen Einsatz in den Vereinigten Staaten ausgewählt.
            Durchführung von Schulungen, Unterstützung beim Wissenstransfer und Mitarbeit an der Entwicklung des lokalen Teams.
            Enge Zusammenarbeit mit Kollegen verschiedener Standorte zur Verbesserung von Prozessen und zum Austausch bewährter Methoden.
            `,

            skills: [
              "Schulung",
              "Führung",
              "Internationale Zusammenarbeit",
              "Problemlösung",
            ],
          },

          {
            title: "Projektleiter",
            period: "Sep. 2022 — Heute",
            location: "Lissabon, Portugal",

            description: `
            Direkter Kundenkontakt und Betreuung von Kundenkonten.
            Planung von Zeitplänen und Koordination von Teams.
            Feedback sowie kontinuierliche Verbesserung der Servicequalität.
            Kundenbetreuung und operative Unterstützung.
            `,

            skills: [
              "Kundenbetreuung",
              "Teammanagement",
              "Kommunikation",
              "Planung",
            ],
          },

          {
            title: "Teamleiter / Inventur-Supervisor",
            period: "Sep. 2019 — Heute",
            location: "Lissabon, Portugal",

            description: `
            Vorbereitung und Organisation von Inventuren.
            Schulung und Koordination von Teams.
            Umfassende Kenntnisse der Unternehmenssoftware und interner Prozesse.
            Umsetzung kundenspezifischer Abläufe.
            `,

            skills: [
              "Teamführung",
              "Teambuilding",
              "Schulung",
              "Operations",
            ],
          },

          {
            title: "Inventurmitarbeiter",
            period: "Mai 2018 — Sep. 2019",
            location: "Lissabon, Portugal",

            description: `
            Durchführung von Bestandszählungen in verschiedenen Handelsumgebungen mit besonderem Fokus auf Genauigkeit und Effizienz.
            Produktives Arbeiten unter Zeitdruck bei gleichzeitig zuverlässiger Erfassung der Inventurdaten.
            `,

            skills: [
              "Genauigkeit",
              "Produktivität",
              "Teamarbeit",
            ],
          },
        ],
      },
    ],
      },
    
    skills: {
      title: "Kenntnisse",

      programming: {
        title: "Programmierung",
        items: [
          "TypeScript",
          "Python",
          "SQL",
        ],
      },

      web: {
        title: "Webentwicklung",
        items: [
          "React",
          "Next.js",
          "HTML",
          "CSS",
          "Tailwind CSS",
        ],
      },

      backend: {
        title: "Backend & Datenbanken",
        items: [
          "Node.js",
          "REST APIs",
          "PostgreSQL",
          "SQL Server",
          "MySQL",
          "Microsoft Access",
        ],
      },

      tools: {
        title: "Tools & DevOps",
        items: [
          "Git",
          "GitHub",
          "Docker",
          "VS Code",
          "Excel",
          "Power BI",
        ],
      },
      },

    contact: {
      title: "Kontakt",

      status: "Offen für neue Möglichkeiten",

      heading: "Lass uns in Kontakt treten.",

      description:
        "Ich bin immer offen für interessante Projekte oder neue Ideen. Immer weiterlernen.",

      email: {
        label: "E-Mail",
        value: "tiagomattias@outlook.pt",
      },

      linkedin: {
        label: "LinkedIn",
        value: "Tiago Matias",
        url: "https://www.linkedin.com/in/tiagomattias/",
      },

      github: {
        label: "GitHub",
        value: "hiamatias",
        url: "https://github.com/hiamatias",
      },

      instagram: {
        label: "Instagram",
        value: "@tiagomattias",
        url: "https://www.instagram.com/tiagomattias/",
      },

      location: {
        label: "Standort",
        value: "Wien, Österreich",
      },

      downloadCV: "Lebenslauf herunterladen",
      },
  },
}

