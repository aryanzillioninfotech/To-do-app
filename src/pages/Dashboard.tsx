import { useState } from "react";
import { Button, Grid, Typography, ButtonGroup } from "@mui/material";
import { TaskCard } from "../components/TaskCard";
import { AddTaskModal } from "../components/AddTaskModal";
import { useTaskContext } from "../context/TaskContext";

export const Dashboard = () => {
  const { tasks } = useTaskContext();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true; 
  });

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <Typography variant="h4">Your Tasks</Typography>

        <div className="flex-button">
          <Button variant="contained" onClick={() => setOpen(true)}>
            + Add Task
          </Button>
        </div>
      </div>

      {/* 🔹 Filter Buttons */}
      <ButtonGroup sx={{ mt: 2 }}>
        <Button
          variant={filter === "all" ? "contained" : "outlined"}
          onClick={() => setFilter("all")}
        >
          All
        </Button>
        <Button
          variant={filter === "active" ? "contained" : "outlined"}
          onClick={() => setFilter("active")}
        >
          Active
        </Button>
        <Button
          variant={filter === "completed" ? "contained" : "outlined"}
          onClick={() => setFilter("completed")}
        >
          Completed
        </Button>
      </ButtonGroup>

      {/* 🔹 Task Grid */}
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {filteredTasks.length === 0 && (
          <Typography variant="body1" sx={{ mt: 2 }}>
            No {filter} tasks found.
          </Typography>
        )}
        {filteredTasks.map((task) => (
          <div key={task.id}>
            <TaskCard task={task} />
          </div>
        ))}
      </Grid>

      <AddTaskModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
};
