"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSitePreferences } from "@/app/SitePreferences";

const projects = [
    {
        name: "PillReminder",
        image: "/images/pillreminder-project-image.png",
        technologies: ["Flutter", "Dart", "Firebase"],
        route: "/projects/pillreminder",
        hoverColor: "#2563eb",
    },
    {
        name: "PillReminder Website",
        image: "/images/pillreminder-website-project-image.png",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Next.js"],
        url: "https://pillreminder-six.vercel.app/",
        hoverColor: "#2563eb",
    },
    {
        name: "Synesis",
        image: "/images/SynesisProjectLogo.png",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Next.js", "Supabase", "Three.js..."],
        url: "https://getsynesis.vercel.app/",
        hoverColor: "#FF8074",
    },
    {
        name: "FitTrack",
        image: "/images/FitTrackProjectLogo.png",
        technologies: ["Expo", "React Native", "JavaScript"],
        route: "/projects/fittrack",
        hoverColor: "#F8F24C",
    },
];

export default function Projects() {
    const [activeProject, setActiveProject] = useState(0);
    const router = useRouter();
    const { language } = useSitePreferences();
    const selectedProject = projects[activeProject];

    return (
        <section id="projects" className="flex min-h-screen flex-col items-center justify-center px-6 py-24 sm:px-10">
            <div className="w-full max-w-[1200px]">
                <motion.div
                    className="mb-12"
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                >
                    <h1 className="font-space text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                        {language === "pt" ? "Projetos" : "Projects"}
                    </h1>
                    <span className="mt-3 block h-1 w-20 rounded-full bg-primary" />
                </motion.div>

                <div className="grid items-start gap-12 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[minmax(0,1fr)_minmax(280px,460px)] lg:gap-20">
                    <div className="lg:order-first">
                        {projects.map((project, index) => {
                            const isActive = activeProject === index;

                            return (
                                <motion.article
                                    key={project.name}
                                    className="border-b border-slate-300/70 py-6 first:pt-0 last:border-b-0"
                                    initial={{ opacity: 0, y: 32 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: false, amount: 0.2 }}
                                    transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
                                    onMouseEnter={() => setActiveProject(index)}
                                >
                                    <button
                                        type="button"
                                        className="group w-full cursor-pointer text-left"
                                        onFocus={() => setActiveProject(index)}
                                        onClick={() => {
                                            if (project.route) {
                                                router.push(project.route);
                                            }
                                            if (project.url) {
                                                window.open(project.url, "_blank", "noopener,noreferrer");
                                            }
                                        }}
                                        aria-label={language === "pt" ? `Selecionar projeto ${project.name}` : `Select project ${project.name}`}
                                    >
                                        <div className="mb-3 flex items-center gap-4">
                                            <span className="font-space text-sm font-semibold text-slate-400">
                                                _0{index + 1}
                                            </span>
                                            <div className="relative overflow-hidden">
                                                <h2 className="font-space text-3xl font-bold tracking-tight text-slate-400 transition-colors duration-300 sm:text-6xl">
                                                    {project.name}
                                                </h2>
                                                <motion.h2
                                                    aria-hidden="true"
                                                    className="absolute inset-0 font-space text-3xl font-bold tracking-tight sm:text-6xl"
                                                    style={{ color: project.hoverColor }}
                                                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                                                    animate={{
                                                        clipPath: isActive
                                                            ? "inset(0 0 0 0)"
                                                            : "inset(0 100% 0 0)",
                                                    }}
                                                    transition={{ duration: 0.28, ease: "easeOut" }}
                                                >
                                                    {project.name}
                                                </motion.h2>
                                            </div>
                                        </div>

                                        <div className="ml-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                                            {project.technologies.map((technology, technologyIndex) => (
                                                <span key={technology} className="flex items-center gap-3">
                                                    {technologyIndex > 0 && (
                                                        <span
                                                            aria-hidden="true"
                                                            className="size-1.5 rounded-full"
                                                            style={{ backgroundColor: project.hoverColor }}
                                                        />
                                                    )}
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>
                                    </button>
                                </motion.article>
                            );
                        })}
                    </div>

                    <motion.div
                        className="order-first h-fit lg:order-last lg:sticky lg:top-16 lg:-mt-16 lg:self-start"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.15 }}
                        transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
                    >
                        <div
                            className="relative mx-auto aspect-[0.73] w-full max-w-[19rem] sm:max-w-[460px]"
                            data-selected-project={selectedProject.name}
                        >
                            <div className="absolute inset-[3%_6%_4%] overflow-hidden rounded-[8%]">
                                {selectedProject.image && (
                                    <motion.img
                                        key={selectedProject.name}
                                        src={selectedProject.image}
                                        alt={selectedProject.name}
                                        className="size-full object-cover"
                                        initial={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
                                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                        transition={{ duration: 0.65, ease: "easeOut" }}
                                    />
                                )}
                            </div>
                            <img
                                src="/images/large-liquid-container-frame.png"
                                alt=""
                                aria-hidden="true"
                                className="absolute inset-0 size-full object-fill"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}