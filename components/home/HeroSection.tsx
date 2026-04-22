import Link from "next/link";

export default function HeroSection() {
    return (
        <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            <div className="space-y-8">
                <p className="text-sm font-medium text-gray-500">PORTFOLIO</p>

                <div className="space-y-4">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                        문제를 해결하는 백엔드 개발자
                    </h1>

                    <p className="max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                        API 설계부터 배포까지, 실제 서비스 흐름을 이해하고 구현합니다.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
                        FastAPI
                    </span>
                    <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
                        Next.js
                    </span>
                    <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
                        Docker
                    </span>
                    <span className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700">
                        AWS EC2
                    </span>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Link
                        href="/projects"
                        className="rounded-lg bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
                    >
                        프로젝트 보기
                    </Link>

                    <Link
                        href="https://github.com/tlswogur0603-cpu"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-gray-300 px-5 py-3 text-sm font-medium text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
                    >
                        GitHub
                    </Link>
                </div>
            </div>
        </section>
    );
}