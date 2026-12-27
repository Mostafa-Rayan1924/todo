import { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import { createAuthContext } from "../constants/AuthContext";
import ThemeToggle from "../constants/ThemeToggle";

const Auth = () => {
  let [login, setLogin] = useState(false);
  let { userData, authFunc, loading } = useContext(createAuthContext);
  let [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  if (userData) return <Navigate to="/homepage" replace />;
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    authFunc(formData, login);
  };
  return (
    <div className="grid place-items-center min-h-screen px-4">
      <div className="relative py-3 px-6 rounded-2xl w-full max-w-105 bg-white dark:bg-slate-900 shadow dark:border dark:border-slate-800 transition-colors">
        <div className="flex justify-end">
          <ThemeToggle />
        </div>
        <div className="space-y-2 flex mt-1 items-center justify-center flex-col">
          <div className="size-12 mb-4 rounded-2xl grid place-items-center bg-element">
            <svg
              className="text-white text-4xl"
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24">
              <title>check-broken</title>
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.5">
                <path strokeLinejoin="round" d="M14 12L9 17L5 13" />
                <path d="M16.5 9.5L19 7" />
              </g>
            </svg>
          </div>
          <h2 className="font-bold text-2xl">تودو ليست</h2>
          <p className="text-slate-400  ">
            سجّل دخولك تكمل شغلك{"  "}
            {!login && (
              <span className="text-primary dark:text-indigo-400 font-bold">
                لاول مره
              </span>
            )}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="w-full ">
          <div className="space-y-3">
            <div
              className="space-y-1
          ">
              <label htmlFor="login-email">الإيميل</label>
              <input
                className="w-full bg-[#fbfbfe] dark:bg-slate-800 rounded-lg px-5 py-2.5
               border outline-none border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                name="email"
                onChange={handleChange}
                type="email"
                autoComplete="email"
                placeholder="ادخل الايميل"
                required=""
              />
            </div>
            <div
              className="space-y-1
          ">
              <label htmlFor="login-pass">كلمة السر</label>
              <input
                onChange={handleChange}
                className="w-full bg-[#fbfbfe] dark:bg-slate-800 rounded-lg px-5 py-2.5
               border outline-none border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="ادخل كلمة السر"
                required=""
              />
            </div>
          </div>
          <button
            className={`w-full ${loading && "opacity-50 cursor-not-allowed"} hover:-translate-y-0.5 bg-element mt-4 transition text-white py-2 text-2xl rounded-lg`}
            disabled={loading}>
            {loading ? "جاري المعالجة..." : "أرسل"}
          </button>
        </form>
        {login ? (
          <p className="mt-3 mb-2 text-center">
            معندكش حساب؟
            <span
              onClick={() => setLogin(false)}
              className="text-primary dark:text-indigo-400 cursor-pointer font-bold">
              سجل حساب
            </span>
          </p>
        ) : (
          <p className="mt-3 mb-2 text-center">
            عندك حساب؟{"  "}
            <span
              onClick={() => setLogin(true)}
              className="text-primary dark:text-indigo-400 cursor-pointer font-bold">
              اعمل تسجيل دخول
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Auth;
