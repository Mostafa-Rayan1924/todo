import { useContext, useState } from "react";
import api from "../constants/api";
import { createAuthContext } from "../constants/AuthContext";
import toast from "react-hot-toast";
import UpdateTodo from "./UpdateTodo";
import TodoModal from "./TodoModal";

const OneTodo = ({ todo, setTodos }) => {
  let { userData } = useContext(createAuthContext);
  let [openEdit, setOpenEdit] = useState(false);
  let [openDetails, setOpenDetails] = useState(false);
  let [loading, setLoading] = useState(false);
  let [loadDel, setLoadDel] = useState(false);

  const handleChange = async (e) => {
    setLoading(true);
    try {
      let data = await api.patch(
        `/todos/${todo.id}`,
        {
          done: e.target.checked,
        },
        {
          headers: {
            Authorization: `Bearer ${userData?.token}`,
          },
        },
      );
      setTodos(
        (prevTodos) =>
          prevTodos.map((t) =>
            t.id === todo.id ? { ...t, done: data.data.done } : t,
          ),
        toast.success("تم تحديث المهمة بنجاح"),
      );
    } catch (error) {
      toast.error(error.response?.data?.error || "حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  };
  const handleDel = async () => {
    setLoadDel(true);
    try {
      await api.delete(`/todos/${todo.id}`, {
        headers: {
          Authorization: `Bearer ${userData?.token}`,
        },
      });
      setTodos(
        (prevTodos) => prevTodos.filter((t) => t.id !== todo.id),
        toast.success("تم الحذف بنجاح"),
      );
    } catch (error) {
      toast.error(error.response?.data?.error || "حدث خطأ ما");
    } finally {
      setLoadDel(false);
    }
  };
  return (
    <>
      {openEdit ? (
        <UpdateTodo todo={todo} setTodos={setTodos} setOpenEdit={setOpenEdit} />
      ) : (
        <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-2 flex-1 min-w-0">
              <input
                onChange={handleChange}
                disabled={loading}
                className={`min-w-5 ${loading ? "cursor-not-allowed " : ""} min-h-5 mt-0.5  accent-emerald-500`}
                type="checkbox"
                checked={todo?.done}
              />
              <div
                role="button"
                tabIndex={0}
                onClick={() => setOpenDetails(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenDetails(true);
                  }
                }}
                title="اضغط لعرض التفاصيل كاملة"
                className="flex-1 min-w-0 cursor-pointer group">
                <h3 className="group-hover:text-primary dark:group-hover:text-indigo-400 transition">
                  {todo?.title}
                </h3>
                <p className="text-sm max-w-90 md:max-w-120 lg:max-w-fit line-clamp-1  text-gray-400 dark:text-slate-400">
                  {todo?.notes}
                </p>
                <p className="text-xs text-primary dark:text-indigo-400 flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-3 h-3">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {todo?.created_at &&
                    new Date(todo.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex max-w-fit gap-2">
              <button
                onClick={() => setOpenEdit(true)}
                className="bg-white dark:bg-slate-800 shadow border hover:bg-blue-900 dark:hover:bg-indigo-600 hover:text-white transition text-slate-500 dark:text-slate-300 cursor-pointer border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1">
                تعديل
              </button>
              <button
                onClick={handleDel}
                disabled={loadDel}
                className={`bg-white dark:bg-slate-800 ${loadDel ? "cursor-not-allowed" : "hover:bg-pink-800 dark:hover:bg-rose-700 hover:text-white"} shadow border transition text-slate-500 dark:text-slate-300 cursor-pointer border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1`}>
                {loadDel ? (
                  <svg
                    className="animate-spin h-5 w-5 text-primary dark:text-indigo-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  "حذف"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      {openDetails && (
        <TodoModal
          todo={todo}
          onClose={() => setOpenDetails(false)}
          onEdit={() => {
            setOpenDetails(false);
            setOpenEdit(true);
          }}
          onDelete={handleDel}
          onToggleDone={handleChange}
          loading={loading}
          loadDel={loadDel}
        />
      )}
    </>
  );
};

export default OneTodo;
