import { useState, useContext } from "react";
import toast from "react-hot-toast";
import api from "../constants/api";
import { createAuthContext } from "../constants/AuthContext";

const UpdateTodo = ({ todo, setTodos, setOpenEdit }) => {
  const { userData } = useContext(createAuthContext);
  let [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: todo.title,
    notes: todo.notes ?? "",
  });

  const handleEdit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("الرجاء ملء عنوان المهمة");
      return;
    }

    if (formData.title === todo.title && formData.notes === (todo.notes ?? "")) {
      setOpenEdit(false);
      return;
    }
    setLoading(true);
    try {
      const res = await api.patch(`/todos/${todo.id}`, formData, {
        headers: {
          Authorization: `Bearer ${userData?.token}`,
        },
      });

      setTodos((prev) =>
        prev.map((item) => (item.id === todo.id ? res.data : item)),
      );

      toast.success("تم تعديل المهمة بنجاح");
      setOpenEdit(false);
    } catch (e) {
      toast.error(e.response?.data?.error || "حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
      <form
        onSubmit={handleEdit}
        className="rounded-2xl space-y-4 w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mt-4 p-5 transition-colors">
        <div>
          <input
            value={formData.title}
            onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value,
              })
            }
            className="w-full bg-[#fbfbfe] dark:bg-slate-800 rounded-lg p-2.5 border outline-none border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
            name="title"
          />
        </div>

        <div>
          <textarea
            value={formData.notes}
            onChange={(e) =>
              setFormData({
                ...formData,
                notes: e.target.value,
              })
            }
            className="w-full bg-[#fbfbfe] dark:bg-slate-800 resize-none h-20 rounded-lg p-2.5 border outline-none border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
            name="notes"
          />
        </div>

        <div className="w-full grid place-items-center">
          <button
            disabled={loading}
            type="submit"
            className={`w-[50%] ${loading && "opacity-50 cursor-not-allowed"} bg-element cursor-pointer text-white py-2 text-xl rounded-lg`}>
            تعديل المهمة
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateTodo;
