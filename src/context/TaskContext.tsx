import React, { createContext, useContext } from "react";
// import { Task } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { v4 as uuidv4 } from "uuid";
import type { Task } from "../types";

interface TaskContextType {
    tasks: Task[];
    addTask: (task: Omit<Task, "id" | "createdAt">) => void;
    toggleComplete: (id: string) => void;
    deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | null>(null);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);

    const addTask = (task: Omit<Task, "id" | "createdAt">) => {
        const newTask: Task = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            ...task,
        };
        setTasks([...tasks, newTask]);
    };

    const toggleComplete = (id: string) => {
        setTasks(
            tasks.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    const deleteTask = (id: string) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, toggleComplete, deleteTask }}>
            {children}
        </TaskContext.Provider>
    );
};

export const useTaskContext = () => {
    const ctx = useContext(TaskContext);
    if (!ctx) throw new Error("useTaskContext must be used within TaskProvider");
    return ctx;
};
