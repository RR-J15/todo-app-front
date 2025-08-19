import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./todo.css";

function ToDoList() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [popup, setPopup] = useState({ show: false, text: "", type: "success" });
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }
    fetchTodos();
  }, []);

  const showPopup = (text, type = "success") => {
    setPopup({ show: true, text, type });
    setTimeout(() => setPopup({ show: false, text: "", type }), 3000);
  };

  const fetchTodos = async () => {
    try {
      const res = await API.get("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    }
  };

  const addTodo = async () => {
    if (!newTitle) return;
    try {
      const res = await API.post("/todos", { title: newTitle });
      setTodos([...todos, res.data]);
      setNewTitle("");
      showPopup("✅ Tâche ajoutée !");
    } catch {
      showPopup("❌ Erreur lors de l'ajout !", "error");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await API.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
      showPopup("🗑️ Tâche supprimée !");
    } catch {
      showPopup("❌ Impossible de supprimer la tâche !", "error");
    }
  };

  const startEdit = (todo) => {
    setEditId(todo._id);
    setEditTitle(todo.title);
  };

  const saveEdit = async (id) => {
    try {
      const res = await API.put(`/todos/${id}`, { title: editTitle });
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
      setEditId(null);
      setEditTitle("");
      showPopup("💾 Tâche sauvegardée !");
    } catch {
      showPopup("❌ Impossible de sauvegarder la tâche !", "error");
    }
  };

  const toggleCompleted = async (todo) => {
    try {
      const res = await API.put(`/todos/${todo._id}`, { completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === todo._id ? res.data : t)));
      const msg = todo.completed ? "❌ Tâche non complétée !" : "✅ Tâche complétée !";
      showPopup(msg);
    } catch {
      showPopup("❌ Impossible de mettre à jour la tâche !", "error");
    }
  };

  return (
    <div className="todo-container">
      <h2>Ma ToDo List</h2>

      {popup.show && (
        <div className={`popup ${popup.type}`}>
          {popup.text}
        </div>
      )}

      <div className="todo-add">
        <input
          type="text"
          placeholder="Nouvelle tâche..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button className="btn-add" onClick={addTodo}>Ajouter</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className="todo-item">
            {editId === todo._id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="edit-input"
                />
                <button className="btn-save" onClick={() => saveEdit(todo._id)}>💾 Sauvegarder</button>
              </>
            ) : (
              <>
                <span className={`todo-title ${todo.completed ? "completed" : ""}`}>
                  {todo.title}
                </span>
                <button className="btn-edit" onClick={() => startEdit(todo)}>✏️ Modifier</button>
                <button className="btn-toggle" onClick={() => toggleCompleted(todo)}>
                  {todo.completed ? "❌ Annuler" : "✅ Compléter"}
                </button>
                <button className="btn-delete" onClick={() => deleteTodo(todo._id)}>🗑️ Supprimer</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
