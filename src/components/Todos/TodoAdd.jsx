import { useContext, useState } from "react";
import toast from "react-hot-toast";
import api from "../constants/api";
import { createAuthContext } from "../constants/AuthContext";

const TodoAdd = ({ setTodos }) => {
  let [loading, setLoading] = useState(false);
  let [newTodo, setNewTodo] = useState({
    title: "",
    notes: "",
  });
  let { userData } = useContext(createAuthContext);
  let handleSubmit = async (e) => {
    e.preventDefault();
    if (newTodo.title.trim() === "") {
      toast.error("الرجاء إدخال عنوان المهمة");
      return;
    }
    setLoading(true);
    try {
      let res = await api.post("/todos", newTodo, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      });
      if (res.status !== 201) {
        throw new Error(error.response?.data?.error || "حدث خطأ ما");
      }
      setTodos((prev) => [...prev, res.data]);
      setNewTodo({
        title: "",
        notes: "",
      });
      toast.success("تمت إضافة المهمة بنجاح");
    } catch (error) {
      toast.error(error.response?.data?.error || "حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="border-b border-slate-300 dark:border-slate-800 pb-4">
      <h2 className="text-2xl">تودوهاتي</h2>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl space-y-4 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mt-4 p-5 transition-colors">
        <div>
          <label className="mb-1 block">ادخل العنوان</label>
          <input
            value={newTodo.title}
            placeholder="ادخل العنوان "
            className="w-full bg-[#fbfbfe] dark:bg-slate-800 rounded-lg p-2.5
               border outline-none border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            name="title"
            onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
          />
        </div>
        <div>
          <label className="mb-1 block">ادخل الوصف</label>
          <textarea
            placeholder="ادخل الوصف اختياري  "
            className="w-full bg-[#fbfbfe] dark:bg-slate-800 resize-none h-20 rounded-lg p-2.5
               border outline-none border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            name="notes"
            value={newTodo.notes}
            onChange={(e) => setNewTodo({ ...newTodo, notes: e.target.value })}
          />
        </div>
        <div className="w-full grid place-items-center">
          <button
            type="submit"
            className={`w-[50%] bg-element text-white py-2 text-xl rounded-lg ${loading ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-600"}`}
            disabled={loading}>
            إضافة المهمة
          </button>
        </div>
      </form>
    </div>
  );
};

export default TodoAdd;
