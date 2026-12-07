import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/mockApi";

const semesters = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const rcList = ["열송학사", "손양원", "카이퍼", "카마이클", "장기려", "토레이"];

function Signup() {
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget.elements;
    const data = {
      name: form.fullName.value,
      email: form.email.value.trim().toLowerCase(),
      password: form.password.value,
      RC: form.rc.value
    };

    if (role === "student") {
      data.studentId = Number(form.studentId.value);
      data.semester = Number(form.semester.value);
      data.major1 = form.major1.value;
      data.major2 = form.major2.value;
    }

    if (role === "admin") {
      data.majorclass = form.majorclass.value;
      data.nonemajorclass = form.nonemajorclass.value;
    }

    setError("");
    setSaving(true);

    try {
      await registerUser(data, role);

      if (role === "student") {
        navigate("/login");
      } else {
        navigate("/admin-login");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">회원가입</h1>

        <label className="block">
          가입 유형
          <select
            className="w-full"
            value={role}
            disabled={saving}
            onChange={(e) => {
              setRole(e.target.value);
              setError("");
            }}
          >
            <option value="">학생 또는 교수 선택</option>
            <option value="student">학생</option>
            <option value="admin">교수</option>
          </select>
        </label>

        {role !== "" && (
          <form key={role} onSubmit={handleSubmit} className="mt-4 space-y-4">
            <label className="block">
              이름
              <input className="w-full" name="fullName" required />
            </label>

            {role === "student" && (
              <>
                <label className="block">
                  학번
                  <input
                    className="w-full"
                    name="studentId"
                    inputMode="numeric"
                    pattern="[0-9]+"
                    required
                  />
                </label>

                <label className="block">
                  학기
                  <select className="w-full" name="semester" defaultValue="" required>
                    <option value="">학기 선택</option>
                    {semesters.map((semester) => (
                      <option key={semester} value={semester}>
                        {semester}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  1전공
                  <input className="w-full" name="major1" required />
                </label>

                <label className="block">
                  2전공 (선택)
                  <input className="w-full" name="major2" />
                </label>
              </>
            )}

            {role === "admin" && (
              <>
                <label className="block">
                  담당 전공 강의 (선택)
                  <input className="w-full" name="majorclass" />
                </label>

                <label className="block">
                  담당 교양 강의 (선택)
                  <input className="w-full" name="nonemajorclass" />
                </label>
              </>
            )}

            <label className="block">
              RC
              <select className="w-full" name="rc" defaultValue="" required>
                <option value="">RC 선택</option>
                {rcList.map((rc) => (
                  <option key={rc} value={rc}>
                    {rc}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              이메일
              <input className="w-full" name="email" type="email" required />
            </label>

            <label className="block">
              비밀번호
              <input className="w-full" name="password" type="password" required />
            </label>

            {error !== "" && <p className="text-red-600">{error}</p>}

            <button className="btn-primary w-full" type="submit" disabled={saving}>
              회원가입
            </button>
          </form>
        )}

        <Link to="/login" className="block mt-4 text-primary">
          로그인으로 돌아가기
        </Link>
      </div>
    </main>
  );
}

export default Signup;