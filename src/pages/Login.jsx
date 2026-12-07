import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginStudent } from "../services/mockApi";

// Login page for students
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await loginStudent(email, password);
      localStorage.setItem("student_user", JSON.stringify(user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center px-4">
      <div className="card w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
            S
          </div>
          <h1 className="text-3xl font-bold text-gray-900">학생 로그인</h1>
          <p className="text-gray-600 mt-2">공인출석계 시스템</p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-800 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              required
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 font-semibold disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600 text-sm">
            교수님이신가요?{" "}
            <Link to="/admin-login" className="text-primary font-semibold hover:text-blue-900">
              교수 로그인
            </Link>
          </p>
          <p className="text-gray-600 text-sm">
            아직 계정이 없으신가요?{" "}
            <Link to="/signup" className="text-primary font-semibold hover:text-blue-900">
              회원가입
            </Link>
          </p>
        </div>

        {/* <div className="mt-4 p-4 bg-blue-50 rounded-lg text-sm text-gray-700">
          <p className="font-semibold mb-2">Demo Credentials:</p>
          <p>Email: student@example.com</p>
          <p>Password</p>
        </div> */}
      </div>
    </div>
  );
}

export default Login;
