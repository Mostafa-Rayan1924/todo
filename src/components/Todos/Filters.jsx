const Filters = ({ todos, setFilter, filter }) => {
  let allTodos = todos.length;

  let activeTodos = todos.filter((todo) => !todo.done).length;

  let completedTodos = todos.filter((todo) => todo.done).length;

  let btns = [
    { name: "الكل", count: allTodos },
    { name: "لسه", count: activeTodos },
    { name: "مكتمل", count: completedTodos },
  ];

  return (
    <div className="flex items-center gap-2">
      {btns.map((btn) => (
        <button
          key={btn.name}
          onClick={() => setFilter(btn.name)}
          className={`bg-white dark:bg-slate-900 shadow border text-sm cursor-pointer transition duration-300 ${filter === btn.name ? "border-primary text-primary dark:border-indigo-400 dark:text-indigo-400" : "border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:dark:text-slate-200"} rounded-lg px-3 py-1`}>
          {btn.name} ({btn.count})
        </button>
      ))}
    </div>
  );
};

export default Filters;
