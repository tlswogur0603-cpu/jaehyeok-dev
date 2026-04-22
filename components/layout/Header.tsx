import Link from "next/link";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <Link
                    href="/"
                    className="text-lg font-bold tracking-tight text-gray-900 transition hover:text-gray-600"
                >
                    jaehyeok.dev
                </Link>

                <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
                    <Link href="/" className="transition hover:text-gray-900">
                        Home
                    </Link>

                    <Link href="/projects/d-agent" className="transition hover:text-gray-900">
                        Projects
                    </Link>

                    <Link
                        href="https://github.com/tlswogur0603-cpu"
                        target="_blank"
                        className="rounded-lg border border-gray-300 px-3 py-1.5 transition hover:border-gray-900 hover:text-gray-900"
                    >
                        GitHub
                    </Link>
                </nav>
            </div>
        </header>
    );
}