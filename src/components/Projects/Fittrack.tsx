"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSitePreferences } from "@/app/SitePreferences";

type GalleryImage = {
    src: string;
    alt: string;
};

const mockupImages = [
    {
        src: "/images/fittrack_mockups/login-screen.png",
        alt: "FitTrack login screen",
    },
    {
        src: "/images/fittrack_mockups/home-screen.png",
        alt: "FitTrack home screen",
    },
    {
        src: "/images/fittrack_mockups/workoutlist-screen.png",
        alt: "FitTrack workout list screen",
    },
    {
        src: "/images/fittrack_mockups/workoutlist2-screen.png",
        alt: "FitTrack second workout list screen",
    },
    {
        src: "/images/fittrack_mockups/workout-screen.png",
        alt: "FitTrack workout screen",
    },
    {
        src: "/images/fittrack_mockups/history-screen.png",
        alt: "FitTrack history screen",
    },
    {
        src: "/images/fittrack_mockups/profile-screen.png",
        alt: "FitTrack profile screen",
    },
];

export default function Fittrack() {
    const { language } = useSitePreferences();
    const isPortuguese = language === "pt";
    const [activeMockup, setActiveMockup] = useState(0);
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    useEffect(() => {
        if (!selectedImage) {
            return;
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setSelectedImage(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedImage]);

    const showPreviousMockup = () => {
        setActiveMockup((current) => (current - 1 + mockupImages.length) % mockupImages.length);
    };

    const showNextMockup = () => {
        setActiveMockup((current) => (current + 1) % mockupImages.length);
    };

    return (
        <main className="min-h-screen overflow-x-clip px-6 py-8 text-slate-950 sm:px-10 sm:py-10">
            <div className="mx-auto max-w-6xl">
                <Link
                    href="/#projects"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
                >
                    <span className="text-xl leading-none transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true">
                        ←
                    </span>
                    Back
                </Link>

                <section className="mx-auto flex max-w-[760px] flex-col py-20">
                    <div className="flex flex-wrap items-center justify-start gap-8">
                        <h1 className="font-space text-5xl font-bold tracking-tight sm:text-7xl">
                            FitTrack
                        </h1>
                        <a
                            href="https://github.com/raphaelsoares01/fittrack"
                            target="_blank"
                            rel="noreferrer"
                            className="group inline-flex h-12 items-center gap-3 rounded-full border border-white/80 bg-white/35 px-5 shadow-[0_10px_28px_rgba(65,149,244,0.1)] backdrop-blur-xl transition duration-300 hover:-translate-y-1"
                            aria-label={isPortuguese ? "Abrir FitTrack no GitHub" : "Open FitTrack on GitHub"}
                        >
                            <img
                                src="/images/simple_icons/github-simple-icon.svg"
                                alt=""
                                aria-hidden="true"
                                className="size-5 object-contain transition-transform duration-300 group-hover:scale-110"
                            />
                            <span className="text-sm font-semibold text-slate-700">GitHub</span>
                        </a>
                    </div>

                    <div className="mt-16 space-y-9">
                        <div>
                            <h2 className="mb-3 font-space text-sm font-bold uppercase tracking-[0.2em] text-primary">
                                {isPortuguese ? "Sobre" : "About"}
                            </h2>
                            <p className="text-base leading-7 text-slate-600">
                                {isPortuguese
                                    ? "FitTrack é um projeto desenvolvido para explorar como a tecnologia pode contribuir para a prática de atividades físicas e o condicionamento físico pessoal. Seu principal objetivo é oferecer aos usuários uma maneira simples de organizar seus treinos e acompanhar sua evolução ao longo do tempo."
                                    : "FitTrack is an academic project developed to explore how technology can support physical activity and personal fitness. Its main goal is to provide users with a simple way to organize their workouts and track their progress over time."}
                            </p>
                        </div>
                        <div>
                            <h2 className="mb-3 font-space text-sm font-bold uppercase tracking-[0.2em] text-primary">
                                {isPortuguese ? "Descrição" : "Description"}
                            </h2>
                            {isPortuguese ? (
                                <p className="text-base leading-7 text-slate-600">
                                    O projeto consiste em um aplicativo mobile voltado ao planejamento e acompanhamento de treinos. Ele permite que os usuários criem rotinas de exercícios, selecionem atividades, registrem séries, repetições e cargas, além de acompanhar seu histórico de treinamentos.
                                    <br />
                                    <br />
                                    O aplicativo também conta com um calendário semanal de atividades, sistema de badges (conquistas), estatísticas pessoais e gráficos de evolução para ajudar os usuários a monitorarem seu desenvolvimento.
                                </p>
                            ) : (
                                <p className="text-base leading-7 text-slate-600">
                                    The project is a mobile application focused on workout planning and fitness tracking. It allows users to create workout routines, select exercises, record sets, repetitions, and weights, and monitor their training history.
                                    <br />
                                    <br />
                                    The application also includes a weekly activity calendar, achievement badges, personal statistics, and progress charts to help users follow their development.
                                </p>
                            )}
                        </div>
                        <div>
                            <h2 className="mb-3 font-space text-sm font-bold uppercase tracking-[0.2em] text-primary">
                                {isPortuguese ? "Como Funciona" : "How It Works"}
                            </h2>
                            {isPortuguese ? (
                                <p className="text-base leading-7 text-slate-600">
                                    Ao abrir o aplicativo, o usuário é direcionado à tela de login e criação de conta. Após criar sua conta, ele informa dados pessoais, como nome, peso, altura e idade. Em seguida, pode escolher o tema de sua preferência e acessar a tela inicial.
                                    <br />
                                    <br />
                                    A tela inicial apresenta o calendário semanal de treinos, o progresso nas conquistas e um gráfico de evolução dos exercícios. Pela barra de navegação, o usuário também pode acessar seu perfil, seus planos de treino e seu histórico.
                                    <br />
                                    <br />
                                    Na tela de criação de treinos, o usuário pode montar suas próprias rotinas selecionando exercícios do catálogo disponível e configurando a quantidade de séries e repetições. Os treinos salvos ficam disponíveis para serem utilizados sempre que desejar treinar.
                                    <br />
                                    <br />
                                    Ao iniciar um treino, o aplicativo orienta o usuário durante cada exercício selecionado. Durante a sessão, é possível registrar as cargas utilizadas, concluir séries, acompanhar os tempos de descanso e pausar ou retomar o treino quando necessário.
                                    <br />
                                    <br />
                                    Após finalizar um treino, a sessão é salva e fica disponível na tela de Histórico. Nela, o usuário pode consultar seus treinos concluídos, exercícios, séries, repetições, cargas, duração e volume total de treinamento.
                                    <br />
                                    <br />
                                    A tela inicial também apresenta um gráfico de evolução, no qual o usuário pode selecionar um exercício e acompanhar as mudanças em sua maior carga registrada ao longo das sessões concluídas.
                                    <br />
                                    <br />
                                    O calendário semanal registra os dias de treino e contribui para o sistema de conquistas. Ao completar cinco dias de treinamento em uma semana, o usuário ganha um ponto na primeira badge. Ao completar os sete dias, desbloqueia um ponto na segunda badge.
                                    <br />
                                    <br />
                                    A tela de Perfil apresenta informações pessoais, foto de perfil, quantidade total de treinos concluídos, sequência atual de treinos, badges acumuladas e configurações da conta. O usuário também pode editar seus dados e alternar entre os temas claro e escuro.
                                </p>
                            ) : (
                                <p className="text-base leading-7 text-slate-600">
                                    When opening the app, users are taken to the login and account creation screen. After creating an account, they enter personal information such as name, weight, height, and age. They can then choose their preferred theme and access the home screen.
                                    <br />
                                    <br />
                                    The home screen displays the weekly training calendar, achievement progress, and an exercise progress chart. Users can also access their profile, workout plans, and training history through the navigation bar.
                                    <br />
                                    <br />
                                    From the workout creation screen, users can build their own routines by selecting exercises from the available catalog and configuring the number of sets and repetitions. Saved workouts can be accessed whenever the user wants to train.
                                    <br />
                                    <br />
                                    When starting a workout, the app guides the user through each selected exercise. During the session, users can record the weight used, complete their sets, follow rest timers, and pause or resume the workout whenever necessary.
                                    <br />
                                    <br />
                                    Once a workout is completed, the session is saved and becomes available in the History screen. There, users can review their completed workouts, exercises, sets, repetitions, weights, duration, and total training volume.
                                    <br />
                                    <br />
                                    The Home screen also includes a progress chart where users can select an exercise and follow changes in their maximum recorded weight across completed sessions.
                                    <br />
                                    <br />
                                    The weekly calendar tracks training days and contributes to the achievement system. By completing five training days in a week, users earn a point for the first badge. Completing all seven days unlocks a point for the second badge.
                                    <br />
                                    <br />
                                    The Profile screen displays personal information, profile picture, total completed workouts, current workout streak, accumulated badges, and account settings. Users can also edit their information and switch between light and dark themes.
                                </p>
                            )}
                            <div className="mt-10 flex flex-col items-center gap-5">
                                <div className="flex w-full items-center justify-between gap-4">
                                    <button
                                        type="button"
                                        onClick={showPreviousMockup}
                                        className="rounded-full border border-slate-300 px-4 py-2 text-2xl leading-none text-slate-600 transition-colors hover:border-primary hover:text-primary"
                                        aria-label={isPortuguese ? "Imagem anterior" : "Previous image"}
                                    >
                                        ←
                                    </button>
                                    <div className="flex h-[520px] w-[256px] items-center justify-center sm:h-[560px] sm:w-[276px]">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedImage(mockupImages[activeMockup])}
                                            className="size-full cursor-zoom-in"
                                            aria-label={isPortuguese ? "Ampliar imagem" : "Enlarge image"}
                                        >
                                            <AnimatePresence mode="wait">
                                                <motion.img
                                                    key={mockupImages[activeMockup].src}
                                                    src={mockupImages[activeMockup].src}
                                                    alt={mockupImages[activeMockup].alt}
                                                    className="block size-full object-contain"
                                                    initial={{ opacity: 0, x: 16 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -16 }}
                                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                                />
                                            </AnimatePresence>
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={showNextMockup}
                                        className="rounded-full border border-slate-300 px-4 py-2 text-2xl leading-none text-slate-600 transition-colors hover:border-primary hover:text-primary"
                                        aria-label={isPortuguese ? "Próxima imagem" : "Next image"}
                                    >
                                        →
                                    </button>
                                </div>
                                <div className="flex items-center gap-2" aria-label={isPortuguese ? "Imagem atual" : "Current image"}>
                                    {mockupImages.map((mockup, index) => (
                                        <button
                                            key={mockup.src}
                                            type="button"
                                            onClick={() => setActiveMockup(index)}
                                            className={`size-2.5 rounded-full transition-colors ${
                                                activeMockup === index ? "bg-primary" : "bg-slate-300"
                                            }`}
                                            aria-label={`${isPortuguese ? "Mostrar imagem" : "Show image"} ${index + 1}`}
                                            aria-current={activeMockup === index ? "true" : undefined}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="mb-3 font-space text-sm font-bold uppercase tracking-[0.2em] text-primary">
                                {isPortuguese ? "Resultados" : "Results"}
                            </h2>
                            {isPortuguese ? (
                                <p className="text-base leading-7 text-slate-600">
                                    Após o desenvolvimento, o aplicativo reuniu planejamento de treinos, acompanhamento de sessões, estatísticas pessoais e monitoramento de evolução em uma única plataforma. Suas principais funcionalidades foram integradas ao Supabase para armazenar informações dos usuários, planos de treino, sessões concluídas e registros de exercícios.
                                </p>
                            ) : (
                                <p className="text-base leading-7 text-slate-600">
                                    After development, the application brought together workout planning, session tracking, personal statistics, and progress monitoring in a single platform. Its main features were integrated with Supabase to store user information, workout plans, completed sessions, and exercise records. The project demonstrates how mobile development and database technologies can be combined to create a practical fitness tracking application.
                                </p>
                            )}
                        </div>
                        <div>
                            <h2 className="mb-3 font-space text-sm font-bold uppercase tracking-[0.2em] text-primary">
                                {isPortuguese ? "'Tecnologias & Técnica" : "Tech & Technique"}
                            </h2>
                            <p className="text-base leading-7 text-slate-600">
                                {isPortuguese
                                    ? "React Native, Expo, JavaScript, Supabase, PostgreSQL"
                                    : "React Native, Expo, JavaScript, Supabase, PostgreSQL"}
                            </p>
                        </div>
                        <div>
                            <h2 className="mb-3 font-space text-sm font-bold uppercase tracking-[0.2em] text-primary">
                                {isPortuguese ? "Ano" : "Year"}
                            </h2>
                            <p className="text-base leading-7 text-slate-600">2026</p>
                        </div>
                    </div>
                </section>
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-6 backdrop-blur-md"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedImage(null)}
                            role="dialog"
                            aria-modal="true"
                            aria-label={selectedImage.alt}
                        >
                            <motion.div
                                className="relative flex max-h-[92vh] max-w-[92vw] items-center justify-center"
                                initial={{ scale: 0.94, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.94, opacity: 0 }}
                                transition={{ duration: 0.2, ease: "easeOut" }}
                                onClick={(event) => event.stopPropagation()}
                            >
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.alt}
                                    className="max-h-[88vh] max-w-[88vw] object-contain"
                                />
                                <button
                                    type="button"
                                    onClick={() => setSelectedImage(null)}
                                    className="absolute -right-3 -top-3 flex size-10 items-center justify-center rounded-full bg-white text-2xl leading-none text-slate-700 shadow-lg transition-colors hover:bg-primary hover:text-white"
                                    aria-label={isPortuguese ? "Fechar imagem ampliada" : "Close enlarged image"}
                                >
                                    ×
                                </button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
}