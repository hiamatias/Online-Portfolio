import {Language, translations,} from "@/src/i18n/translations";
import { divTitle, title, divContent, contactStatus, contactLine, contactHeading, contactDescription, contactBox, contactPlatform, contactDetail, experienceScroll, contactDownloadCV } from "./textformats";

type ContactProps = {
  language: Language;
};

export default function Contact({language, }: ContactProps) {
  const content = translations[language].contact;

  return (
    <div className="flex h-auto min-h-0 w-full flex-col p-5 sm:p-6 lg:h-full lg:p-10">

      {/* Title */}
        <div className={divTitle}>
        <h2 className={title}>{content.title} </h2>
        <div className={divContent} />
        </div>


      {/* CONTENT */}
      <div className="mt-10 flex flex-1 flex-col items-center">

        {/* STATUS */}
        <div className={contactStatus}>
        <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
        <span className={contactLine}>{content.status}</span>
        </div>


        {/* INTRO */}
        <div className="mt-6 text-center">
          <h3 className={contactHeading}>{content.heading}</h3>
          <p className={contactDescription}>{content.description}</p>
        </div>

        {/* CONTACT GRID */}
        <div className="mt-8 grid w-full gap-4 xl:grid-cols-2">

          {/* EMAIL */}
          <a href={`mailto:${content.email.value}`}
            className={contactBox}>
            <p className={contactPlatform}> {content.email.label} </p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <span className={contactDetail}> {content.email.value} </span>
              <span className={contactDetail}> ↗</span>
            </div>
          </a>


          {/* LINKEDIN */}
          <a
            href={content.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className={contactBox}>
            <p className={contactPlatform}> {content.linkedin.label} </p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <span className={contactDetail}> {content.linkedin.value} </span>
              <span className={contactDetail}> ↗</span>
            </div>
          </a>

          {/* INSTAGRAM */}
          <a
            href={content.instagram.url}
            target="_blank"
            rel="noreferrer"
            className={contactBox}>
            <p className={contactPlatform}> {content.instagram.label} </p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <span className={contactDetail}> {content.instagram.value} </span>
              <span className={contactDetail}> ↗</span>
            </div>
          </a>
          


          {/* GITHUB */}
          <a
            href={content.github.url}
            target="_blank"
            rel="noreferrer"
            className={contactBox}>
            <p className={contactPlatform}> {content.github.label} </p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <span className={contactDetail}> {content.github.value} </span>
              <span className={contactDetail}> ↗</span>
            </div>
          </a>


          {/* LOCATION */}
          <div className={contactBox}>
            <p className={contactPlatform}>{content.location.label}</p>
            <p className="mt-4 text-white/70">{content.location.value}</p>
          </div>

        {/* CV */}
        <a href="/cv/Tiago-Matias-CV.pdf"
          download className={contactDownloadCV}> {content.downloadCV} <span>↓</span>
        </a>
      </div>
      </div>
    </div>
  );
}