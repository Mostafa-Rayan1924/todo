import { useEffect } from "react";
import { createPortal } from "react-dom";

const formatDateTime = (dateValue) => {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const TodoModal = ({
  todo,
  onClose,
  onEdit,
  onDelete,
  onToggleDone,
  loading,
  loadDel,
}) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const hasNotes = Boolean(todo?.notes?.trim());
  const createdAtText = formatDateTime(todo?.created_at);
  const updatedAtText =
    todo?.updated_at && todo.updated_at !== todo.created_at
      ? formatDateTime(todo.updated_at)
      : "";

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 dark:bg-slate-950/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="todo-modal-title">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl transition-colors">
        <div className="h-1 w-full bg-element shrink-0" />

        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <label
              className={`flex items-center gap-2 cursor-pointer ${loading ? "opacity-60 cursor-not-allowed" : ""}`}>
              <input
                onChange={onToggleDone}
                disabled={loading}
                className={`min-w-5 min-h-5 accent-emerald-500 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
                type="checkbox"
                checked={Boolean(todo?.done)}
              />
              <span
                className={`text-sm px-2.5 py-0.5 rounded-lg border transition-colors ${
                  todo?.done
                    ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800"
                    : "bg-[#fbfbfe] dark:bg-slate-800 text-primary dark:text-indigo-400 border-slate-200 dark:border-slate-700"
                }`}>
                {todo?.done ? "مكتمل" : "لسه"}
              </span>
            </label>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="size-8 grid place-items-center bg-white dark:bg-slate-800 shadow border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg cursor-pointer transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-4 h-4">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="space-y-1">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">
              العنوان
            </span>
            <h2
              id="todo-modal-title"
              className={`text-xl sm:text-2xl leading-relaxed break-words text-slate-900 dark:text-slate-100 ${
                todo?.done ? "line-through opacity-60" : ""
              }`}>
              {todo?.title}
            </h2>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs text-slate-500 dark:text-slate-400 block">
              التفاصيل
            </span>
            <div className="w-full bg-[#fbfbfe] dark:bg-slate-800 rounded-lg p-3.5 border border-slate-200 dark:border-slate-700 min-h-24 transition-colors">
              {hasNotes ? (
                <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words text-slate-700 dark:text-slate-200">
                  {todo.notes}
                </p>
              ) : (
                <p className="text-sm text-gray-400 dark:text-slate-500">
                  لا توجد تفاصيل إضافية لهذه المهمة
                </p>
              )}
            </div>
          </div>

          {(createdAtText || updatedAtText) && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-primary dark:text-indigo-400">
              {createdAtText && (
                <p className="flex items-center gap-1.5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-3.5 h-3.5 shrink-0">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>تاريخ الإنشاء: {createdAtText}</span>
                </p>
              )}
              {updatedAtText && (
                <p className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-3.5 h-3.5 shrink-0">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z"
                    />
                  </svg>
                  <span>آخر تعديل: {updatedAtText}</span>
                </p>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-[#fbfbfe] dark:bg-slate-900/60 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onEdit}
              className="bg-white dark:bg-slate-800 shadow border hover:bg-blue-900 dark:hover:bg-indigo-600 hover:text-white transition text-slate-500 dark:text-slate-300 cursor-pointer border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1">
              تعديل
            </button>
            <button
              type="button"
              onClick={onDelete}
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

          <button
            type="button"
            onClick={onClose}
            className="bg-element text-white px-5 py-1.5 rounded-lg cursor-pointer hover:opacity-90 transition">
            إغلاق
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default TodoModal;
