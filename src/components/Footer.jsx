import { Link } from "react-router-dom";

// Footer component
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white shadow-md border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-primary mb-3">공인출석계 시스템</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              학생의 출석 인정 신청부터 팀 교수 1차 확인 및 강의 교수 최종 승인까지
              체계적으로 지원하는 온라인 출결 관리 시스템입니다.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">바로가기</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-primary">
                  홈
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-primary">
                  학생 로그인
                </Link>
              </li>
              <li>
                <Link to="/admin-login" className="hover:text-primary">
                  교수 로그인
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-primary">
                  회원가입
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-3">문의 및 안내</h4>
            <p className="text-sm text-gray-600">
              담당 부서: 학사지원팀 / 교무처
            </p>
            <p className="text-sm text-gray-600 mt-1">
              이메일: academic@handong.edu
            </p>
            <p className="text-sm text-gray-600 mt-1">
              문의 전화: 054-260-1114
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-600 text-sm">
          <p>
            &copy; {currentYear} 공인출석계 시스템. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;