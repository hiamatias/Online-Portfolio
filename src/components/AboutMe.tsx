import { divContent, divHighlights, divTitle, highlights, paragraphs, title } from "@/src/components/textformats";
import { Language, translations } from "../i18n/translations";

type AboutMeProps = {language: Language;};

export default function AboutMe({ language }: AboutMeProps) {
  const content = translations[language].about;

  return (
    <div className="h-full w-full p-5 sm:p-6 lg:p-10">

      {/* Title */}
      <div className={divTitle}>
      <h2 className={title}>{content.title} </h2>
      <div className={divContent} />
      </div>

      {/* Content */}
      <div className={divHighlights}>

        {/* Details */}
        <section>
          <h3 className={highlights}>{content.detailsTitle} </h3>
          <p className={paragraphs}>{content.details}</p>
        </section>

        {/* Languages */}
        <section>
          <h3 className={highlights}>{content.languagesTitle}</h3>
          <p className={paragraphs}>{content.languages}</p>
        </section>

        {/* Hobbies */}
        <section>
          <h3 className={highlights}>{content.hobbiesTitle}</h3>
          <p className={paragraphs}>{content.hobbies}</p>
        </section>

        {/* Soft Skills */}
        <section>
          <h3 className={highlights}>{content.softSkillsTitle}</h3>
          <p className={paragraphs}>{content.softSkills}</p>
        </section>

      </div>
    </div>
  );
}