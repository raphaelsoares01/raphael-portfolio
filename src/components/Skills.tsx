"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useSitePreferences } from "@/app/SitePreferences";

const categories = [
  {
    title: "Frontend",
    skills: [
      ["HTML", "html"],
      ["CSS", "css"],
      ["JavaScript", "javascript"],
      ["TypeScript", "typescript"],
      ["React", "react"],
      ["Tailwind CSS", "tailwind"],
      ["Next.js", "nextjs"],
    ],
  },
  {
    title: "Backend",
    skills: [
      ["Java", "java"],
      ["Python", "python"],
      ["C#", "csharp"],
      ["C++", "cpp"],
      ["Node.js", "nodejs"],
    ],
  },
  {
    title: "Mobile",
    skills: [
      ["Dart", "dart"],
      ["Flutter", "flutter"],
      ["Expo", "expo"],
    ],
  },
  {
    title: "Database",
    titlePt: "Banco de dados",
    skills: [
      ["PostgreSQL", "postgresql"],
      ["SQL Server", "sql"],
      ["MySQL", "mysql"],
      ["Firebase", "firebase"],
      ["Supabase", "supabase"],
    ],
  },
  {
    title: "DevOps & Cloud",
    skills: [
      ["AWS", "aws"],
      ["Docker", "docker"],
      ["Kubernetes", "kubernetes"],
      ["GitHub Actions", "githubactions"],
      ["Vercel", "vercel"],
    ],
  },
  {
    title: "Tools",
    titlePt: "Ferramentas",
    skills: [
      ["GitHub", "github"],
      ["Git", "git"],
      ["Figma", "figma"],
      ["Power BI", "powerbi"],
      ["Excel", "excel"],
    ],
  },
];

export default function Skills({ logos }: { logos: string[] }) {
  const { language } = useSitePreferences();

  return (
    <section id="skills" className="flex min-h-screen flex-col items-center justify-center px-6 py-20 sm:px-10">
      <motion.h1
        className="font-space mb-12 w-full max-w-[1200px] text-left text-[clamp(2rem,11vw,3rem)] font-bold tracking-tight text-slate-900 sm:text-6xl"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.35 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        {language === "pt" ? "Habilidades" : "Skills"}
        <span className="mt-3 block h-1 w-20 rounded-full bg-pink-500" />
      </motion.h1>

      <div className="w-full max-w-[1200px] space-y-10 sm:space-y-16">
        {categories.map(({ title, titlePt, skills }) => (
          <motion.section
            key={title}
            className="grid gap-5 sm:gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)] xl:gap-10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <h2 className="text-2xl font-bold uppercase sm:text-3xl lg:pt-2 lg:text-[1.625rem] xl:text-[2rem]">
              {language === "pt" && titlePt ? titlePt : title}
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:gap-6">
              {skills.map(([name, slug]) => {
                const logo = `${slug}-logo-liquid-glass.png`;

                return (
                  <article
                    key={slug}
                    className="group relative aspect-[1562/1007] w-full max-w-72 justify-self-center transition-transform duration-300 hover:-translate-y-1"
                  >
                    <Image
                      src="/images/liquid-container.png"
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 210px, (min-width: 640px) 30vw, 45vw"
                      className="rounded-[1.35rem] opacity-80"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-[4%] px-[6%] text-center">
                      {logos.includes(logo) && (
                        <Image
                          src={`/images/skills/${logo}`}
                          alt=""
                          width={64}
                          height={64}
                          className="size-16 max-h-[46%] object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      )}
                      <p className="text-sm leading-tight font-semibold tracking-wide text-slate-700 sm:text-base xl:text-lg">
                        {name}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </motion.section>
        ))}
      </div>
    </section>
  );
}
