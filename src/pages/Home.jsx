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
            Smart Complaint System
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Efficient complaint management for educational institutions
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Student Login
            </button>
            <button
              onClick={() => navigate("/admin-login")}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary"
            >
              Admin Login
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="bg-white text-primary px-8 py-3 rounded-lg"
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
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                Easy Complaint Filing
              </h3>
              <p className="text-gray-600">
                Simple and intuitive form to file complaints with image upload
                support.
              </p>
            </div>

            <div className="card">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                Real-time Tracking
              </h3>
              <p className="text-gray-600">
                Track the status of your complaints in real-time with detailed
                updates.
              </p>
            </div>

            <div className="card">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">
                Fast Resolution
              </h3>
              <p className="text-gray-600">
                Efficient complaint management system for faster resolution of
                issues.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Access the complaint management system using your student or admin
            credentials.
          </p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <button
              onClick={() => navigate("/login")}
              className="btn-primary px-8 py-3"
            >
              Login as Student
            </button>
            <button
              onClick={() => navigate("/admin-login")}
              className="btn-secondary px-8 py-3"
            >
              Login as Admin
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
