'use client';
import { firstAside } from "@/src/asides";
import { background, mainDiv, mainDivGradient } from "@/src/background";
import { outerContainer, innerContainer, mainContainer } from "@/src/containers";
import { authorDiv, authorDivImage, authorDivText, authorDivText2} from "@/src/divs";
import { centerGlow, leftGlow, rightGlow } from "@/src/glows";
import { firstSection } from "@/src/sections";
import { authorImage } from "@/src/images";
import { authorSpan } from "@/src/spans";
import { TabId, tabs } from "@/src/tabs";
import { useState } from "react";
import { menuNav } from "@/src/nav";
import { buttonNav } from "@/src/buttons";
import { Language, translations } from "@/src/i18n/translations";
import LanguageSelector from "@/app/LanguageSelector";
import AboutMe from "@/src/components/AboutMe";
import Courses from "@/src/components/Courses";
import Projects from "@/src/components/Projects";
import Experience from "@/src/components/Experience";
import Skills from "@/src/components/Skills";
import Contact from "@/src/components/Contact";
import Image from 'next/image'

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("about");
  const [language, setLanguage] = useState<Language>("en");
  const content = translations[language];

  return (
    <main className={background}>
      <LanguageSelector
      language={language}
      onLanguageChange={setLanguage}/>

      {/* Background */}
      <div className={mainDiv}>
        <div className={mainDivGradient} />
        <div className={leftGlow} />
        <div className={rightGlow} />
        <div className={centerGlow} />

        <div className={mainContainer}>

        <section className={firstSection}>

        {/* Outer Container */}
        <div className={outerContainer}>

          {/* SIDEBAR */}
          <aside className={firstAside}>

            {/* AUTHOR */}
            <div className={authorDiv}>

              {/* Foto */}
              <div className={authorDivImage}>
                <Image {...authorImage} />
              </div>

              {/* Texto */}
              <div className={authorDivText}>

                <div className={authorDivText2}>
                  <span className={authorSpan}>
                    Tiago Matias
                  </span>
                </div>

                <div className={authorDivText2}>
                  <span className={authorSpan}>
                    Software Engineer
                  </span>
                </div>

              </div>
            </div>


            {/* NAVIGATION */}
            <nav className={menuNav}>
              {tabs.map((tab) => {
                const isActive = activeTab === tab;

                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={buttonNav(isActive)}
                  >
                    {content.tabs[tab]}
                  </button>
                );
              })}
            </nav>

          </aside>


          {/* INNER CONTAINER */}
          <div className={innerContainer}>

            {activeTab === "about" && (
              <AboutMe language={language} />
            )}

            {activeTab === "courses" && (
              <Courses language={language} />
            )}

            {activeTab === "projects" && (
              <Projects language={language} />
            )}

            {activeTab === "experience" && (
              <Experience language={language} />
            )}

            {activeTab === "skills" && (
              <Skills language={language} />
            )}

            {activeTab === "contact" && (
              <Contact language={language} />
            )}

          </div>

        </div>
      </section></div></div>
    </main>
  );
}