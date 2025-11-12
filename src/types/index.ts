export type Category = "Work" | "Personal" | "Learning";

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: Category;
  completed: boolean;
  createdAt: string;
}
