import { create } from 'zustand';

export interface TaskItem {
  id: string;
  title: string;
  description?: string;
  category: 'work' | 'personal';
  dueTime: string;
  priority: 'low' | 'medium' | 'high';
  isCompleted: boolean;
  reminderEnabled: boolean;
  createdAt: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  amount: number;
  spent: number;
  month: string;
  notes?: string;
  isCompleted: boolean;
  createdAt: string;
}

const TASKS_KEY = 'myplan_tasks';
const BUDGET_KEY = 'myplan_budget';

function readTasks(): TaskItem[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(TASKS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function readBudget(): BudgetItem[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(BUDGET_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

export const useAppStore = create<{
  tasks: TaskItem[];
  budgetItems: BudgetItem[];
  loadFromStorage: () => void;
  setTasks: (tasks: TaskItem[]) => void;
  setBudgetItems: (items: BudgetItem[]) => void;
  addTask: (task: TaskItem) => void;
  updateTask: (task: TaskItem) => void;
  deleteTask: (id: string) => void;
  addBudgetItem: (item: BudgetItem) => void;
  deleteBudgetItem: (id: string) => void;
}>((set, get) => ({
  tasks: readTasks(),
  budgetItems: readBudget(),
  loadFromStorage: () => set({ tasks: readTasks(), budgetItems: readBudget() }),
  setTasks: (tasks) => { localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)); set({ tasks }); },
  setBudgetItems: (items) => { localStorage.setItem(BUDGET_KEY, JSON.stringify(items)); set({ budgetItems: items }); },
  addTask: (task) => {
    const tasks = [task, ...get().tasks];
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    set({ tasks });
  },
  updateTask: (task) => {
    const tasks = get().tasks.map((t) => (t.id === task.id ? task : t));
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    set({ tasks });
  },
  deleteTask: (id) => {
    const tasks = get().tasks.filter((t) => t.id !== id);
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    set({ tasks });
  },
  addBudgetItem: (item) => {
    const budgetItems = [item, ...get().budgetItems];
    localStorage.setItem(BUDGET_KEY, JSON.stringify(budgetItems));
    set({ budgetItems });
  },
  deleteBudgetItem: (id) => {
    const budgetItems = get().budgetItems.filter((b) => b.id !== id);
    localStorage.setItem(BUDGET_KEY, JSON.stringify(budgetItems));
    set({ budgetItems });
  },
}));
