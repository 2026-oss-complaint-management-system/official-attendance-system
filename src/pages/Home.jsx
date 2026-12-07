import { useNavigate } from "react-router-dom";

// Home page
function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Hero Section */}
      <div className="bg-primary text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            공인출석계 시스템
          </h1>
          <p className="text-xl mb-8 opacity-90">
            신청부터 팀·강의 교수 2단계 승인까지 한 번에 처리하는 공인출석 관리 시스템
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              학생 로그인
            </button>
            <button
              onClick={() => navigate("/admin-login")}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary"
            >
              교수 로그인
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              회원가입
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            핵심 기능
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                간편한 제출
              </h3>
              <p className="text-gray-600">
                직관적인 폼으로 공인출석계를 손쉽게 제출합니다.
              </p>
            </div>

            <div className="card">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                실시간 승인 현황 조회
              </h3>
              <p className="text-gray-600">
                제출 대기, 팀 교수 1차 확인, 강의 교수 최종 승인 단계를 실시간으로 확인할 수 있습니다.
              </p>
            </div>

            <div className="card">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                체계적 결재
              </h3>
              <p className="text-gray-600">
                종이 서류 전달 없이 팀 교수님과 강의 교수님의 전용 대시보드에서 신속하게 승인 처리됩니다.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            지금 바로 시작해 보세요
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            학생 또는 교수 계정으로 로그인하여 공인출석계를 신청하고 관리할 수 있습니다.
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <button
              onClick={() => navigate("/login")}
              className="btn-primary px-8 py-3"
            >
              학생 로그인
            </button>
            <button
              onClick={() => navigate("/admin-login")}
              className="btn-secondary px-8 py-3"
            >
              교수 로그인
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
