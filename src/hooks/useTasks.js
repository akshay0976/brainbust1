import { useState, useEffect } from "react";

// Custom hook to manage tasks (CRUD)
export default function useTasks(apiBaseUrl) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch all tasks
    const fetchTasks = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${apiBaseUrl}/tasks`);
            if (!res.ok) throw new Error("Failed to load tasks");
            const data = await res.json();
            setTasks(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Add new task
    const addTask = async (task) => {
        try {
            const res = await fetch(`${apiBaseUrl}/tasks`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(task),
            });
            if (!res.ok) throw new Error("Failed to add task");
            const newTask = await res.json();
            setTasks((prev) => [...prev, newTask]);
        } catch (err) {
            setError(err.message);
        }
    };

    // Delete task
    const deleteTask = async (id) => {
        try {
            const res = await fetch(`${apiBaseUrl}/tasks/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Failed to delete task");
            setTasks((prev) => prev.filter((task) => task.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return { tasks, loading, error, addTask, deleteTask, fetchTasks };
}
