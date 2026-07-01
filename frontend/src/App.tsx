import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAppStore, type BudgetItem, type TaskItem } from './hooks/useStore';
import { useTaskReminders } from './hooks/useTaskReminders';
import Dashboard from './pages/Dashboard';
import NotificationBanner from './components/NotificationBanner';

async function fetchJson<T>(url: string): Promise<T | null> {
  try { const r = await fetch(url); return r.ok ? await r.json() : null; } catch { return null; }
}

export default function App() {
  const { setTasks, setBudgetItems, loadFromStorage } = useAppStore();
  useTaskReminders();
  useEffect(() => {
    loadFromStorage();
    (async () => {
      const tasks = await fetchJson<TaskItem[]>('/api/tasks');
      const budget = await fetchJson<BudgetItem[]>('/api/budget');
      if (Array.isArray(tasks)) setTasks(tasks);
      if (Array.isArray(budget)) setBudgetItems(budget);
    })();
  }, [loadFromStorage, setTasks, setBudgetItems]);
  return (
    <div className="min-h-screen bg-gray-50">
      <NotificationBanner />
      <Dashboard />
      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  );
}
