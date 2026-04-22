export default function AboutSection() {
    return (
        <section className="mx-auto max-w-5xl px-6 py-16">
            <div className="space-y-6">
                <div>
                    <p className="text-sm font-medium text-gray-500">ABOUT</p>
                    <h2 className="text-3xl font-bold text-gray-900">소개</h2>
                </div>

                <p className="max-w-3xl text-gray-700 leading-7">
                    기능을 구현하는 것을 넘어,
                    문제를 정의하고 해결하는 과정에 집중합니다.
                </p>

                <p className="max-w-3xl text-gray-700 leading-7">
                    FastAPI 기반 API 설계, Docker 환경 구성,
                    AWS EC2 배포까지 경험하며
                    서비스의 전체 흐름을 이해하고 구현하고 있습니다.
                </p>
            </div>
        </section>
    );
}