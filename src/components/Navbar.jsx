import { useState } from "react";
import { Link } from "react-router-dom";

// Navbar component
function Navbar({ userRole, userName, onLogout }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold">
              C
            </div>
            <span className="font-bold text-lg text-primary hidden sm:inline">
              공인출석계 시스템
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {userRole === "student" && (
              <>
                <Link to="/dashboard" className="text-gray-700 hover:text-primary">
                  대시보드
                </Link>
                <Link to="/raise-complaint" className="text-gray-700 hover:text-primary">
                  공인출석계 작성
                </Link>
                <Link to="/my-complaints" className="text-gray-700 hover:text-primary">
                  신청 현황
                </Link>
                <Link to="/profile" className="text-gray-700 hover:text-primary">
                  프로필
                </Link>
              </>
            )}

            {userRole === "admin" && (
              <>
                <Link to="/admin-dashboard" className="text-gray-700 hover:text-primary">
                  대시보드
                </Link>
              </>
            )}

            <div className="flex items-center gap-4 border-l border-gray-200 pl-4">
              <span className="text-sm text-gray-600">{userName}</span>
              <button
                onClick={onLogout}
                className="btn-primary text-sm px-3 py-1"
              >
                로그아웃
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            {userRole === "student" && (
              <>
                <Link to="/dashboard" className="block py-2 text-gray-700 hover:text-primary">
                  대시보드
                </Link>
                <Link to="/raise-complaint" className="block py-2 text-gray-700 hover:text-primary">
                  공인출석계 작성
                </Link>
                <Link to="/my-complaints" className="block py-2 text-gray-700 hover:text-primary">
                  신청 현황
                </Link>
                <Link to="/profile" className="block py-2 text-gray-700 hover:text-primary">
                  프로필
                </Link>
              </>
            )}

            {userRole === "admin" && (
              <Link to="/admin-dashboard" className="block py-2 text-gray-700 hover:text-primary">
                대시보드
              </Link>
            )}

            <button
              onClick={onLogout}
              className="btn-primary w-full mt-4 text-sm"
            >
              로그아웃
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
