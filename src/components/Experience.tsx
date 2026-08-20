import {Language, translations} from "@/src/i18n/translations";
import { companyLogo, divContent, divTitle, experienceDots, experienceLine, experienceScroll, experienceSkills, title } from "./textformats";
import { projectDivScroll } from "../divs";


type ExperienceProps = {language: Language;};

export default function Experience({language,}: ExperienceProps) {
  
  const content = translations[language].experience;

  return (
    <div className="flex h-auto min-h-0 w-full flex-col p-5 sm:p-6 lg:h-full lg:p-10">
      {/* TITLE - FIXED */}
      <div className={divTitle}> 
      <h2 className={title}>{content.title}</h2>
      <div className={divContent} />
      </div>

      {/* SCROLL AREA */}
      <div className={projectDivScroll}>
        <div className="flex flex-col gap-6">
          {content.companies.map((company) => (
            <article
              key={company.name}
              className={experienceScroll}
            >
              {/* COMPANY HEADER */}
              <div className={divTitle}>
                {/* COMPANY INITIALS / LOGO */}
                <div className={companyLogo}>{company.shortName}</div>

                <div>
                <h3 className="text-lg font-semibold text-white">{company.name}</h3>
                <p className="mt-1 text-sm text-white/40">{company.totalPeriod}</p>
                </div>
              </div>

              {/* TIMELINE */}
              <div className="mt-8">
                {company.roles.map((role, index) => {
                  const isLast =
                    index === company.roles.length - 1;

                  return (
                    <div
                      key={`${company.name}-${role.title}`}
                      className="relative flex gap-5"
                    >
                      {/* TIMELINE COLUMN */}
                      <div className="relative flex w-4 shrink-0 justify-center">
                        {/* LINE */}
                        {!isLast && ( <div className={experienceLine}/> )}

                        {/* DOT */}
                        <div className={experienceDots}/> </div>

                      {/* ROLE */}
                      <div className={` min-w-0 flex-1 ${isLast ? "pb-1" : "pb-10"}`}>
                        <h4 className="font-medium text-white">{role.title}</h4>

                        <p className="mt-1 text-sm text-white/45">{role.period}</p>

                        {role.location && (
                        <p className="mt-1 text-sm text-white/35">{role.location}</p>)}
                        <p className="mt-4 whitespace-pre-line leading-6 text-white/60">{role.description}</p>

                        {role.skills?.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {role.skills.map((skill) => (
                              <span key={skill} className={experienceSkills}>{skill}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}