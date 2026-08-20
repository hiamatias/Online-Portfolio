import {
  Language,
  translations,
} from "@/src/i18n/translations";
import { divContent, divTitle, skillblock, skillbox, skillgroup, title } from "./textformats";
import { projectDivScroll } from "../divs";


type SkillsProps = {
  language: Language;
};

export default function Skills({
  language,
}: SkillsProps) {
  const content = translations[language].skills;

  return (
    <div className="
        flex
        h-full
        min-h-0
        w-full
        flex-col
        p-10
      "
    >
      {/* TITLE */}
      <div className={divTitle}>
      <h2 className={title}> {content.title} </h2>
      <div className={divContent} />
      </div>

      {/* CONTENT */}
      <div className={projectDivScroll}>
        <div className="grid gap-5 md:grid-cols-2">

          {/* PROGRAMMING */}
          <SkillBlock number="01" title={content.programming.title} skills={content.programming.items}/>

          {/* WEB DEVELOPMENT */}
          <SkillBlock number="02" title={content.web.title} skills={content.web.items}/>

          {/* BACKEND & DATABASES */}
          <SkillBlock number="03" title={content.backend.title} skills={content.backend.items}/>

          {/* TOOLS & DEVOPS */}
          <SkillBlock number="04" title={content.tools.title} skills={content.tools.items}/>

        </div>
      </div>
    </div>
  );
}


type SkillBlockProps = {
  number: string;
  title: string;
  skills: string[];
};


function SkillBlock({number, title, skills}: SkillBlockProps) {
  return (
    <section
      className={skillblock}>
      {/* BLOCK TITLE */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-blue-300/50">{number}</span>
        <h3 className={skillgroup}>{title}</h3>
      </div>

      {/* SKILLS */}
      <div className="mt-6 flex flex-wrap gap-3">
        {skills.map((skill) => (
        <span key={skill} className={skillbox}> {skill}</span>
        ))}
      </div>
    </section>
  );
}