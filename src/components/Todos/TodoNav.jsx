import { useContext } from "react";
import { createAuthContext } from "../constants/AuthContext";
import toast from "react-hot-toast";
import ThemeToggle from "../constants/ThemeToggle";

const TodoNav = () => {
  let { userData, setUserData } = useContext(createAuthContext);

  return (
    <header className="flex border-b border-slate-300 dark:border-slate-800 pb-4 items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="size-8 mb-4 rounded-lg grid place-items-center bg-element">
          <svg
            className="text-white text-xl font-bold"
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 24 24">
            <title>check-broken</title>
            <g
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-width="1.5">
              <path stroke-linejoin="round" d="M14 12L9 17L5 13" />
              <path d="M16.5 9.5L19 7" />
            </g>
          </svg>
        </div>
        <h3 className="font-bold">تودو ليست</h3>
      </div>
      <div className="flex items-center gap-3">
        <h2>
          اهلاً,{" "}
          <span className="text-primary dark:text-indigo-400 text-[11px]">
            {userData?.user?.email.split("@")[0]}
          </span>
        </h2>
        <ThemeToggle />
        <button
          onClick={(e) => {
            e.preventDefault();
            let alert = window.confirm("هل انت متاكد من تسجيل الخروج");
            console.log(alert);
            if (alert) {
              setUserData(null);
              localStorage.removeItem("user");
              toast.success("تم تسجيل الخروج بنجاح");
            }
          }}
          className="bg-white dark:bg-slate-900 cursor-pointer shadow border text-slate-500 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition rounded-lg px-6 py-2">
          خروج
        </button>
      </div>
    </header>
  );
};

export default TodoNav;
