import { Language, translations} from "@/src/i18n/translations";

type CoursesProps = { language: Language; };

export default function Courses({ language }: CoursesProps) {
  const content = translations[language].courses;

  return (
    <div className="h-full w-full p-5 sm:p-6 lg:p-10">

      {/* TITLE */}
      <div className="flex items-center gap-5">
        <h2 className="shrink-0 text-xl font-semibold text-blue-200">
          {content.title}
        </h2>

        <div className="h-px flex-1 bg-white/15" />
      </div>


      {/* CONTENT */}
      <div className="mt-10 flex flex-col gap-10">

        {/* COMPLETED COURSES */}
        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200/80">
            {content.completedTitle}
          </h3>


          <div className="mt-5 flex flex-col gap-4">

            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <h4 className="font-medium text-white">
                {content.course1.title}
              </h4>

              <p className="mt-1 text-sm text-white/50">
                {content.course1.institution}
              </p>

              <p className="mt-3 text-sm leading-6 text-white/60">
                {content.course1.description}
              </p>
            </div>

           

          </div>
        </section>


        {/* CERTIFICATIONS */}
        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200/80">
            {content.certificationsTitle}
          </h3>

          <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className="text-sm font-semibold text-white">
                {content.certifications}
              </h4>
              <p className="mt-1 text-xs text-white/40">
                Software Engineering
              </p>
            </div>

            <a
              href="/certificates/bachelors-degree-software-engineering.pdf"
              download="Tiago-Matias-Bachelors-Degree-in-Software-Engineering.pdf"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-300/20 bg-blue-300/10 px-5 py-3 text-xs text-blue-200 transition hover:border-blue-300/40 hover:bg-blue-300/20"
            >
              <span>{content.downloadCertificate}</span>
            </a>
          </div>
        </section>


        {/* CURRENTLY LEARNING */}
        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200/80">
            {content.learningTitle}
          </h3>

          <p className="mt-3 leading-6 text-white/60">
            {content.learning}
          </p>
        </section>

      </div>
    </div>
  );
}