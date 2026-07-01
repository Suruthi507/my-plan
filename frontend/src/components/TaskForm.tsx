import { useState } from 'react';
import { useAppStore, type TaskItem } from '../hooks/useStore';
import { toast } from 'react-toastify';
import TimePickerAmPm from './TimePickerAmPm';
import { formatTime12h } from '../utils/time';

export default function TaskForm({ category, onClose }: { category: 'work'|'personal'; onClose: () => void }) {
  const { addTask } = useAppStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueTime, setDueTime] = useState('09:00');
  const [priority, setPriority] = useState<TaskItem['priority']>('medium');
  const [reminderEnabled, setReminderEnabled] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { toast.error('Title required'); return; }
    const task: TaskItem = {
      id: crypto.randomUUID(), title: title.trim(), description: description.trim() || undefined,
      category, dueTime, priority, reminderEnabled, isCompleted: false, createdAt: new Date().toISOString(),
    };
    addTask(task);
    toast.success('Task added! Reminder at ' + formatTime12h(dueTime) + ' IST');
    fetch('/api/tasks', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({...task}) }).catch(()=>{});
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="bg-blue-50 p-4 rounded-lg mb-6 border space-y-3">
      <input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="Task title *" className="w-full px-3 py-2 border rounded-lg" />
      <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" className="w-full px-3 py-2 border rounded-lg" rows={2} />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Reminder Time (India AM/PM)</label>
        <TimePickerAmPm value={dueTime} onChange={setDueTime} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <select value={priority} onChange={e=>setPriority(e.target.value as TaskItem['priority'])} className="px-3 py-2 border rounded-lg">
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <label className="flex items-center gap-2 justify-center border rounded-lg bg-white px-3">
          <input type="checkbox" checked={reminderEnabled} onChange={e=>setReminderEnabled(e.target.checked)} /> Notification
        </label>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="flex-1 bg-blue-600 text-white py-2 rounded-lg">Add Task</button>
        <button type="button" onClick={onClose} className="flex-1 bg-gray-300 py-2 rounded-lg">Cancel</button>
      </div>
    </form>
  );
}
