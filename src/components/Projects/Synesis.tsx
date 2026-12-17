"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSitePreferences } from "@/app/SitePreferences";

export default function Synesis() {
    const { language } = useSitePreferences();
    const isPortuguese = language === "pt";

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

                <section id="synesis" className="flex min-h-screen flex-col items-center justify-center px-6 py-24 sm:px-10">
                    <div className="w-full max-w-[1200px]">
                        <p className="text-center text-[3.25rem] font-medium text-gray-800">{isPortuguese ? "IN PROGRESS" : "EM ANDAMENTO"}</p>
                    </div>
                </section>

            </div>
        </main>
    );
}