import React from "react";
// import { Task } from "../types";
import { useTaskContext } from "../context/TaskContext";
import { Card, CardContent, Typography, IconButton, Checkbox } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import type { Task } from "../types";

interface Props {
  task: Task;
}

export const TaskCard: React.FC<Props> = ({ task }) => {
  const { toggleComplete, deleteTask } = useTaskContext();

  return (
    <Card className="task-card">
      <CardContent>
        <div className="task-header">
          <Checkbox
            checked={task.completed}
            onChange={() => toggleComplete(task.id)}
          />
          <Typography variant="h6" sx={{ textDecoration: task.completed ? "line-through" : "none" }}>
            {task.title}
          </Typography>
        </div>
        {task.description && (
          <Typography variant="body2" color="text.secondary">
            {task.description}
          </Typography>
        )}
        <Typography variant="caption" color="text.secondary">
          {task.category} • {new Date(task.createdAt).toLocaleDateString()}
        </Typography>
        <IconButton onClick={() => deleteTask(task.id)} color="error">
          <DeleteIcon />
        </IconButton>
      </CardContent>
    </Card>
  );
};
