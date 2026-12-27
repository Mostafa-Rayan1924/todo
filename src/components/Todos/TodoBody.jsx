import Filters from "./Filters";
import OneTodo from "./OneTodo";

const TodoBody = ({ todos, visibleTodos, loading, setFilter, setTodos, filter }) => {
  return (
    <div
      className="space-y-2
    ">
      <Filters todos={todos} filter={filter} setFilter={setFilter} />

      <div className="rounded-2xl space-y-4 w-full bg-white dark:bg-slate-900 border-2 mt-4 border-dotted border-slate-200 dark:border-slate-700 p-5 transition-colors">
        {loading ? (
          <p className="text-center text-gray-500 dark:text-slate-400">
            جارٍ التحميل...
          </p>
        ) : visibleTodos?.length > 0 ? (
          visibleTodos?.map((todo) => (
            <OneTodo key={todo.id} todo={todo} setTodos={setTodos} />
          ))
        ) : (
          <p className="text-center text-gray-500 dark:text-slate-400">
            لا توجد مهام
          </p>
        )}
      </div>
    </div>
  );
};

export default TodoBody;
