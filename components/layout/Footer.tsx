export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="mx-auto max-w-5xl px-6 py-10">

                {/* 상단 영역 */}
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                    {/* 왼쪽 */}
                    <div>
                        <p className="text-sm font-semibold text-gray-900">
                            신재혁
                        </p>
                        <p className="text-sm text-gray-500">
                            Backend Developer
                        </p>
                    </div>

                    {/* 오른쪽 */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">

                        <a
                            href="mailto:tlswogur0603@gmail.com"
                            className="transition hover:text-gray-900"
                        >
                            Email
                        </a>

                        <a
                            href="https://github.com/tlswogur0603-cpu"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition hover:text-gray-900"
                        >
                            GitHub
                        </a>

                        <a
                            href="/"
                            className="transition hover:text-gray-900"
                        >
                            Portfolio
                        </a>

                    </div>
                </div>

                {/* 하단 라인 */}
                <div className="mt-8 border-t pt-6 text-xs text-gray-400">
                    © 2026 JAEHYEOK. All rights reserved.
                </div>

            </div>
        </footer>
    );
}