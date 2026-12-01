"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCubes } from "@fortawesome/free-solid-svg-icons";

const navLinks = [
    {label : "Home", href: "/"},
    {label : "Assets", href: "/assets"},
    {label : "Register", href: "/assets/create"},
    {label : "About", href: "/about"},
];

export default function Navbar() {
    // Gets the currently active link.
    const pathname = usePathname();

    return (
        <header className="border-b border-slate-800 bg-slate-900 text-white">
            <nav className="mx-auto max-w-7xl w-full flex flex-wrap items-center justify-between gap-4 px-8 py-4">

                <Link href="/" className="text-xl font-bold">
                    <FontAwesomeIcon icon={faCubes} className="mr-1.5" />
                    AssetTrack
                </Link>

                <div className="flex flex-wrap gap-2 text-sm font-medium">

                    {navLinks.map((link) => {
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={isActive ? "page" : undefined}
                                className={`
                                    rounded-lg px-4 py-2 transition-colors
                                    ${
                                        isActive
                                        ? "bg-indigo-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800"
                                    }    
                                `}
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                </div>

            </nav>

        </header>
    )
}