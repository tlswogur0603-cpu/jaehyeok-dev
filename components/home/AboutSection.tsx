export default function AboutSection() {
    return (
        <section className="mx-auto max-w-5xl px-6 py-16">
            <div className="space-y-6">
                <div>
                    <p className="text-sm font-medium text-gray-500">ABOUT</p>
                    <h2 className="text-3xl font-bold text-gray-900">소개</h2>
                </div>

                <p className="max-w-3xl text-gray-700 leading-7">
                    백엔드 구조 설계와 실제 배포 경험을 중심으로 성장하고 있는 개발자입니다.
                    단순히 기능을 구현하는 것을 넘어, 문제를 정의하고 해결하는 과정에 집중합니다.
                </p>

                <p className="max-w-3xl text-gray-700 leading-7">
                    FastAPI 기반 API 설계, Docker 환경 구성, AWS EC2 배포까지 경험하며
                    실제 서비스 흐름을 이해하는 데 집중했습니다.
                </p>
            </div>
        </section>
    );
}