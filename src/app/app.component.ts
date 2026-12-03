import { AfterViewInit, Component, OnDestroy } from "@angular/core";
import { IconComponent, IconName } from "./icon.component";

interface Project {
  number: string;
  type: string;
  title: string;
  description: string;
  stack: string[];
  icon: IconName;
  detail: string;
  githubUrl: string;
}

interface SkillGroup {
  title: string;
  icon: IconName;
  skills: string[];
}

@Component({
  selector: "app-root",
  standalone: true,
  imports: [IconComponent],
  templateUrl: "./app.component.html",
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly currentYear = new Date().getFullYear();
  readonly nav = [
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Journey", link: "#journey" },
    { name: "Contact", link: "#contact" },
  ];

  readonly projects: Project[] = [
    {
  number: "01",
  type: "FULL-STACK WEB APPLICATION",
  title: "Event Management System",
  description:
    "A centralized platform that replaces email and spreadsheet tracking for workshops, trainings, and seminars, with role-based access, registrations, waitlists, attendance tracking, and reports.",
  stack: ["ASP.NET Core Web API", "SQL Server", "Angular", "JWT Auth", "SMTP Email"],
  icon: "database",
  detail: "Role-based access · Registration & waitlists · Attendance & reports",
  githubUrl: "",
},
    {
  number: "02",
  type: "AGENTIC AI WEB APPLICATION",
  title: "Smart Talent Screening & Interview Intelligence Platform",
  description:
    "A multi-agent AI system that screens resumes, matches candidates to job descriptions, analyzes interview transcripts, and produces explainable hiring summaries, with recruiters reviewing and overriding every recommendation.",
  stack: ["C#", "Semantic Kernel", "Microsoft Agent Framework", "Vector DB (RAG)", "Angular"],
  icon: "brain",
  detail: "Multi-agent orchestration · Resume-job matching · Human-in-the-loop review",
  githubUrl: "",
},
    
  ];

  readonly skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "braces",
    skills: ["Java", "Python", "C#"],
  },
  {
    title: "AI Technologies",
    icon: "brain",
    skills: [
      "Semantic Kernel",
      "Microsoft Agent Framework",
      "Agentic AI",
      "Multi-Agent Systems",
      "RAG",
      "Vector Databases",
      "Embeddings",
      "Prompt Engineering",
      "Azure OpenAI",
    ],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["Microsoft SQL Server", "SQL", "MySQL"],
  },
  {
    title: "Backend Technologies",
    icon: "server",
    skills: [
      ".NET",
      "ASP.NET Core",
      "ASP.NET Core Web API",
      "Entity Framework Core",
    ],
  },
  {
    title: "Frontend Technologies",
    icon: "smartphone",
    skills: ["Angular", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
];

  menuOpen = false;
theme: "dark" | "light" = "dark";

  private revealObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealElements.forEach((element) => this.revealObserver?.observe(element));
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  toggleTheme(): void {
    this.theme = this.theme === "dark" ? "light" : "dark";
  }

}
