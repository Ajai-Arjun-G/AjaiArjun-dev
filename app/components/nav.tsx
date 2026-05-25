import Link from "next/link"

export default function Nav() {
    return (
        <nav className= "w-full px-8 py-4 flex items-center justify-between border-b border-gray-200">
            <Link href="/" className="font-bold text-lg">
                ajaiarjun
            </Link>
            <div className="flex gap-6">
                <Link href="/about" className="text-gray-600 hover:text-black transition-colors">
                    About
                </Link>
                <Link href="/projects" className="text-gray-600 hover:text-black transition-colors">
                    Projects
                </Link>
            </div>
        </nav>
    )
}