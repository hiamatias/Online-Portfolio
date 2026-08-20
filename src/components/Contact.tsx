import {
  Language,
  translations,
} from "@/src/i18n/translations";

type ContactProps = {
  language: Language;
};

export default function Contact({
  language,
}: ContactProps) {
  const content = translations[language].contact;

  return (
    <div className="flex h-full min-h-0 w-full flex-col p-10">

      {/* TITLE */}
      <div className="flex shrink-0 items-center gap-5">
        <h2 className="shrink-0 text-xl font-semibold text-blue-200">
          {content.title}
        </h2>

        <div className="h-px flex-1 bg-white/15" />
      </div>


      {/* CONTENT */}
      <div className="mt-10 flex flex-1 flex-col items-center">

        {/* STATUS */}
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/10 bg-blue-300/5 px-4 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />

          <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-blue-100/70">
            {content.status}
          </span>
        </div>


        {/* INTRO */}
        <div className="mt-6 text-center">
          <h3 className="text-3xl font-semibold tracking-tight text-white">
            {content.heading}
          </h3>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/55">
            {content.description}
          </p>
        </div>


        {/* CONTACT GRID */}
        <div className="mt-10 grid w-full gap-4 md:grid-cols-2">

          {/* EMAIL */}
          <a
            href={`mailto:${content.email.value}`}
            className="
              group
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-6
              transition
              duration-200
              hover:border-blue-300/25
              hover:bg-white/[0.07]
            "
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200/60">
              {content.email.label}
            </p>

            <div className="mt-4 flex items-center justify-between gap-4">
              <span className="truncate text-white/70 transition group-hover:text-blue-200">
                {content.email.value}
              </span>

              <span className="text-white/30 transition group-hover:text-blue-200">
                ↗
              </span>
            </div>
          </a>


          {/* LINKEDIN */}
          <a
            href={content.linkedin.url}
            target="_blank"
            rel="noreferrer"
            className="
              group
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-6
              transition
              duration-200
              hover:border-blue-300/25
              hover:bg-white/[0.07]
            "
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200/60">
              {content.linkedin.label}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-white/70 transition group-hover:text-blue-200">
                {content.linkedin.value}
              </span>

              <span className="text-white/30 transition group-hover:text-blue-200">
                ↗
              </span>
            </div>
          </a>


          {/* GITHUB */}
          <a
            href={content.github.url}
            target="_blank"
            rel="noreferrer"
            className="
              group
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-6
              transition
              duration-200
              hover:border-blue-300/25
              hover:bg-white/[0.07]
            "
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200/60">
              {content.github.label}
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-white/70 transition group-hover:text-blue-200">
                {content.github.value}
              </span>

              <span className="text-white/30 transition group-hover:text-blue-200">
                ↗
              </span>
            </div>
          </a>


          {/* LOCATION */}
          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-6
            "
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200/60">
              {content.location.label}
            </p>

            <p className="mt-4 text-white/70">
              {content.location.value}
            </p>
          </div>

        </div>


        {/* CV */}
        <a
          href="/cv/Tiago-Matias-CV.pdf"
          download
          className="
            mt-8
            inline-flex
            items-center
            gap-3
            rounded-xl
            border
            border-blue-300/20
            bg-blue-300/10
            px-6
            py-3
            text-sm
            font-medium
            text-blue-200
            transition
            duration-200
            hover:border-blue-300/40
            hover:bg-blue-300/15
          "
        >
          {content.downloadCV}

          <span>↓</span>
        </a>

      </div>
    </div>
  );
}