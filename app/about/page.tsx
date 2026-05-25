import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About - Ajai Arjun',
    description: 'Creative at heart, curious about tech, with a soft spot for Confectionery.',
}

export default function About() {
    return (
        <main className = "max-w-2xl mx-auto px-8 py-20">
            <h1 className = "text-3xl font-bold mb-6">
                About Me, Myself, and I
            </h1>
            <p className = "text-gray-600 leading-relaxed">
                This is where my story goes.
            </p>
        </main>
    )
}