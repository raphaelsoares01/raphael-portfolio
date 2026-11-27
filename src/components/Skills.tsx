"use client";

import { motion } from "motion/react";
import { useSitePreferences } from "@/app/SitePreferences";

export default function Skills() {
  const { language } = useSitePreferences();
  return (
    <section id="skills" className="flex min-h-screen flex-col items-center justify-center px-6 py-20 sm:px-10">
      <motion.h1
        className="font-space mb-12 w-full max-w-[1200px] text-left text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        {language === "pt" ? "Habilidades" : "Skills"}
        <span className="mt-3 block h-1 w-20 rounded-full bg-pink-500" />
      </motion.h1>

      <motion.div
        className="w-full max-w-[1200px] space-y-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
      >
        <section className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
          <h2 className="mb-0 text-left text-4xl font-bold uppercase lg:pt-2">Frontend</h2>
          <div className="grid grid-cols-2 justify-items-center gap-3 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {/* HTML */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
              
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/html-logo-liquid-glass.png" alt="Logo de HTML" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">HTML</p>
            </div>
          </div>
        </article>

        {/* CSS */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/css-logo-liquid-glass.png" alt="Logo de CSS" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">CSS</p>
            </div>
          </div>
        </article>

        {/* JavaScript */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/javascript-logo-liquid-glass.png" alt="Logo de JavaScript" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">JavaScript</p>
            </div>
          </div>
        </article>

        {/* TypeScript */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/typescript-logo-liquid-glass.png" alt="Logo de TypeScript" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">TypeScript</p>
            </div>
          </div>
        </article>

        {/* React */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/react-logo-liquid-glass.png" alt="Logo de React" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">React</p>
            </div>
          </div>
        </article>

        {/* Tailwind CSS */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/tailwind-logo-liquid-glass.png" alt="Logo de Tailwind CSS" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Tailwind CSS</p>
            </div>
          </div>
        </article>

        {/* Next.js */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/nextjs-logo-liquid-glass.png" alt="Logo de Next.js" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Next.js</p>
            </div>
          </div>
        </article>

        {/* Expo */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/expo-logo-liquid-glass.png" alt="Logo de Expo" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Expo</p>
            </div>
          </div>
        </article>

        {/* Figma */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/figma-logo-liquid-glass.png" alt="Logo de Figma" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Figma</p>
            </div>
          </div>
        </article>

          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
          <h2 className="mb-0 text-left text-4xl font-bold uppercase lg:pt-2">Backend</h2>
          <div className="grid grid-cols-2 justify-items-center gap-3 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">

        {/* Java */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/java-logo-liquid-glass.png" alt="Logo de Java" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Java</p>
            </div>
          </div>
        </article>

        {/* Python */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/python-logo-liquid-glass.png" alt="Logo de Python" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Python</p>
            </div>
          </div>
        </article>

        {/* C# */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/csharp-logo-liquid-glass.png" alt="Logo de C#" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">C#</p>
            </div>
          </div>
        </article>

        {/* C++ */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/cpp-logo-liquid-glass.png" alt="Logo de C++" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">C++</p>
            </div>
          </div>
        </article>

        {/* Dart */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/dart-logo-liquid-glass.png" alt="Logo de Dart" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Dart</p>
            </div>
          </div>
        </article>

        {/* Node.js */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/nodejs-logo-liquid-glass.png" alt="Logo de Node.js" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Node.js</p>
            </div>
          </div>
        </article>

          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
          <h2 className="mb-0 text-left text-4xl font-bold uppercase lg:pt-2">{language === "pt" ? "Banco de dados" : "Database"}</h2>
          <div className="grid grid-cols-2 justify-items-center gap-3 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">

        {/* PostgreSQL */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/postgresql-logo-liquid-glass.png" alt="Logo de PostgreSQL" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">PostgreSQL</p>
            </div>
          </div>
        </article>

        {/* SQL */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/sql-logo-liquid-glass.png" alt="Logo de SQL" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">SQL</p>
            </div>
          </div>
        </article>

        {/* Firebase */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/firebase-logo-liquid-glass.png" alt="Logo de Firebase" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Firebase</p>
            </div>
          </div>
        </article>

        {/* Supabase */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/supabase-logo-liquid-glass.png" alt="Logo de Supabase" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Supabase</p>
            </div>
          </div>
        </article>

          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10">
          <h2 className="mb-0 text-left text-4xl font-bold uppercase lg:pt-2">{language === "pt" ? "Outros" : "Tools"}</h2>
          <div className="grid grid-cols-2 justify-items-center gap-3 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">


        {/* GitHub */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/github-logo-liquid-glass.png" alt="Logo de GitHub" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">GitHub</p>
            </div>
          </div>
        </article>

        {/* Git */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/git-logo-liquid-glass.png" alt="Logo de Git" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Git</p>
            </div>
          </div>
        </article>

        {/* Power BI */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/powerbi-logo-liquid-glass.png" alt="Logo de Power BI" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Power BI</p>
            </div>
          </div>
        </article>

        {/* Excel */}
        <article className="group relative flex flex-col items-center transition duration-300 hover:-translate-y-1">
          <div className="relative w-full max-w-[18rem] overflow-hidden rounded-[1.35rem]">
            <img
              src="/images/liquid-container.png"
              alt=""
              aria-hidden="true"
              className="relative block h-auto w-full opacity-80"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <img src="/images/skills/excel-logo-liquid-glass.png" alt="Logo de Excel" className="size-11 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16" />
              <p className="text-sm font-semibold tracking-wide text-slate-700 sm:text-lg">Excel</p>
            </div>
          </div>
        </article>

          </div>
        </section>
      </motion.div>
    </section>
  );
}