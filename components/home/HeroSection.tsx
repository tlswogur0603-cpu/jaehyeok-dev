export default function HeroSection() {
    return (
        <section className="mx-auto max-w-5xl px-6 py-20">
            <div className="space-y-6">
                <p className="text-sm font-medium text-gray-500">PORTFOLIO</p>

                <div className="space-y-3">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                        문제를 해결하는 백엔드 개발자
                    </h1>
                    {/* <p className="max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                        백엔드 구조 설계와 실제 배포 경험을 바탕으로, 문제를 해결하는 제품을 만드는 데
                        집중하고 있습니다.
                    </p> */}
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
            </div>
        </section>
    );
}