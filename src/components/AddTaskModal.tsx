import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import { useTaskContext } from "../context/TaskContext";
import type { Category } from "../types";
// import { Category } from "../types";

interface Props {
  open: boolean;
  onClose: () => void;
}

export const AddTaskModal: React.FC<Props> = ({ open, onClose }) => {
  const { addTask } = useTaskContext();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [category, setCategory] = useState<Category>("Work");

  const handleSubmit = () => {
    if (!title.trim()) return;
    addTask({ title, description: desc, category, completed: false });
    setTitle("");
    setDesc("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add New Task</DialogTitle>
      <DialogContent>
        <TextField
          label="Title"
          fullWidth
          margin="dense"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          label="Description"
          fullWidth
          margin="dense"
          multiline
          rows={2}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <TextField
          select
          label="Category"
          fullWidth
          margin="dense"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
        >
          <MenuItem value="Work">Work</MenuItem>
          <MenuItem value="Personal">Personal</MenuItem>
          <MenuItem value="Learning">Learning</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">Add Task</Button>
      </DialogActions>
    </Dialog>
  );
};
