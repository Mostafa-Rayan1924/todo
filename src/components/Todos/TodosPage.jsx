import TodoNav from "./TodoNav";
import TodoAdd from "./TodoAdd";
import TodoBody from "./TodoBody";
import { useContext, useEffect, useState } from "react";
import api from "../constants/api";
import { createAuthContext } from "../constants/AuthContext";
import toast from "react-hot-toast";

const TodosPage = () => {
  const { userData } = useContext(createAuthContext);
  let [loading, setLoading] = useState(false);
  let [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("الكل");
  const getTodos = async () => {
    setLoading(true);
    try {
      const res = await api.get("/todos", {
        headers: {
          Authorization: `Bearer ${userData?.token}`,
        },
      });
      setTodos(res.data);
    } catch (error) {
      toast.error(error.response?.data?.error || "حدث خطأ ما");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getTodos();
  }, []);
  const filteredTodos = todos.filter((todo) => {
    if (filter === "لسه") return !todo.done;
    if (filter === "مكتمل") return todo.done;
    return true;
  });
  return (
    <div className="app-container">
      <div className="py-6 space-y-4 divide-amber-300">
        <TodoNav />
        <TodoAdd setTodos={setTodos} />
        <TodoBody
          todos={todos}
          visibleTodos={filteredTodos}
          setFilter={setFilter}
          filter={filter}
          loading={loading}
          setTodos={setTodos}
        />
      </div>
    </div>
  );
};

export default TodosPage;
