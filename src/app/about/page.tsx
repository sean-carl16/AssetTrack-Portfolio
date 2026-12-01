
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
    faCubes,
    faChartSimple,
    faMagnifyingGlass,
    faDatabase,
    faCircleInfo,
    faCode,
    faGraduationCap,
    faBoxOpen,
} from "@fortawesome/free-solid-svg-icons";

const features = [
    {
        title: "Asset Management",
        description: "Register, view, update, and delete IT equipment.",
        icon: faBoxOpen,
        style: "bg-indigo-100 text-indigo-700",
    },
    {
        title: "Inventory Dashboard",
        description: "Monitor equipment statistics and availability.",
        icon: faChartSimple,
        style: "bg-emerald-100 text-emerald-700",
    },
    {
        title: "Search & Filtering",
        description: "Find assets by name, status, and category.",
        icon: faMagnifyingGlass,
        style: "bg-blue-100 text-blue-700",
    },
    {
        title: "Persistent Storage",
        description: "Maintain asset records in a PostgreSQL database.",
        icon: faDatabase,
        style: "bg-amber-100 text-amber-700",
    },
];

const technologies = [
    { name: "Next.js", style: "bg-slate-100 text-slate-700" },
    { name: "React", style: "bg-sky-100 text-sky-700" },
    { name: "TypeScript", style: "bg-blue-100 text-blue-700" },
    { name: "Tailwind CSS", style: "bg-cyan-100 text-cyan-700" },
    { name: "Node.js", style: "bg-green-100 text-green-700" },
    { name: "PostgreSQL", style: "bg-blue-100 text-blue-800" },
    { name: "Font Awesome", style: "bg-indigo-100 text-indigo-700" },
];

export default function AboutPage() {
    return (
        <main className="flex-1 bg-slate-50 p-8">
            <div className="mx-auto w-full max-w-7xl">

                {/* Page Heading */}
                <header className="pb-4 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl text-indigo-700">
                        <FontAwesomeIcon icon={faCubes} aria-hidden="true" />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        About AssetTrack
                    </h1>

                    <p className="mt-2 text-slate-500">
                        A full-stack IT asset management system built with Next.js.
                    </p>
                </header>

                {/* Project Overview */}
                <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-slate-900">
                        <FontAwesomeIcon
                            icon={faCircleInfo}
                            className="mr-2 text-indigo-600"
                            aria-hidden="true"
                        />
                        Project Overview
                    </h2>

                    <p className="mt-3 leading-relaxed text-slate-500">
                        AssetTrack is designed to simplify the management
                        and monitoring of company IT equipment. It provides
                        a centralized platform for registering assets,
                        tracking their status and location, and maintaining
                        an organized inventory.
                    </p>
                </section>

                {/* Key Features */}
                <section className="mt-8">
                    <h2 className="text-xl font-bold text-slate-900">
                        Key Features
                    </h2>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => (
                            <article
                                key={feature.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <div className={`
                                    ${feature.style}
                                    mb-4 flex h-12 w-12
                                    items-center justify-center
                                    rounded-lg text-2xl
                                `}>
                                    <FontAwesomeIcon
                                        icon={feature.icon}
                                        aria-hidden="true"
                                    />
                                </div>

                                <h3 className="font-bold text-slate-900">
                                    {feature.title}
                                </h3>

                                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                    {feature.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Technology Stack */}
                <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-slate-900">
                        <FontAwesomeIcon
                            icon={faCode}
                            className="mr-2 text-indigo-600"
                            aria-hidden="true"
                        />
                        Technology Stack
                    </h2>

                    <div className="mt-4 flex flex-wrap gap-3">
                        {technologies.map((technology) => (
                            <span
                                key={technology.name}
                                className={`
                                    ${technology.style}
                                    rounded-lg px-4 py-2
                                    text-sm font-semibold
                                `}
                            >
                                {technology.name}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Project Purpose */}
                <section className="mt-8 rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
                    <h2 className="text-xl font-bold text-indigo-800">
                        <FontAwesomeIcon
                            icon={faGraduationCap}
                            className="mr-2"
                            aria-hidden="true"
                        />
                        Project Purpose
                    </h2>

                    <p className="mt-3 leading-relaxed text-indigo-700">
                        AssetTrack was developed as a personal learning
                        and portfolio project to gain practical experience
                        in full-stack Next.js development, Server Components,
                        REST APIs, Server Actions, and PostgreSQL integration.
                    </p>
                </section>

                {/* Disclaimer */}
                <p className="mt-8 text-center text-sm text-slate-400">
                    Developed for educational and portfolio purposes by Sean Carl Magallon
                </p>
            </div>
        </main>
    );
}
