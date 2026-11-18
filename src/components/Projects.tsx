import Image from "next/image";
import {Language, translations,} from "@/src/i18n/translations";
import project1Image from "@/src/img/projects/project1.png";
import project2Image from "@/src/img/projects/project2.png";
import { projectDivScroll, projectshowDiv } from "../divs";
import { divTitle, divContent, title, paragraphs, highlights, projectGrid, projectImage, githublink } from "./textformats";

type ProjectsProps = {language: Language;};

const projectData = [
  {
    image: project1Image,
    github: "https://github.com/hiamatias/MAPF-Warehouse-Simulator",
  },
  {
    image: project2Image,
    github: "https://github.com/hiamatias/toymatiaswebsite.git",
  },
];


export default function Projects({language,}: ProjectsProps) {

  const content = translations[language].projects;

  return (
    <div className={projectshowDiv}>

      {/* TITLE */}
      <div className={divTitle}>
        <h2 className={title}>{content.title} </h2>
        <div className={divContent} />
        </div>

      {/* PROJECT LIST - SCROLLS */}
      <div className={projectDivScroll}>
        <div className="flex flex-col gap-6">
          {content.items.map((project, index) => {

            const projectInfo = projectData[index];

            return (
              <article key={project.title} className={projectGrid}>

                {/* LEFT SIDE */}
                <div className="flex flex-col">
                <h3 className={highlights}>{project.title}</h3>
                <p className={paragraphs}>{project.description}</p>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex flex-col gap-3">

                {/* IMAGE */}
                <div className={projectImage}>
                <Image src={projectInfo.image} alt={project.title} fill className="object-cover"/>
                </div>

                {/* GITHUB LINK */}
                <a href={projectInfo.github} target="_blank" rel="noreferrer" className={githublink}> <span>GitHub ↗</span> </a>
                </div>
              </article>
            );
          })}

        </div>
      </div>
    </div>
  );
}