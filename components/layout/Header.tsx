import Link from "next/link";

export default function Header() {
    return (
        <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-lg font-bold text-gray-900">
                    JAEHYEOK.DEV
                </Link>

                <nav className="flex items-center gap-6 text-sm text-gray-600">
                    <Link href="/">Home</Link>
                    <Link href="/projects/d-agent">Projects</Link>
                </nav>
            </div>
        </header>
    );
}