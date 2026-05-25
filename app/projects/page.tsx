import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects - Ajai Arjun",
    description: "An assorted Collection of handcrafted projects, experiments, and half-baked ideas. Some polished, some rough around the edges, but all made with love and a dash of curiosity.",
}

export default function Projects() {
    return (
        <main className = "max-w-2xl mx-auto px-8 py-20">
            <h1 className = "text-3xl font-bold mb-6">
                Projects
            </h1>
            <p className = "text-gray-600 leading-relaxed">
                This is where my projects go.
            </p>
        </main>
    )
}