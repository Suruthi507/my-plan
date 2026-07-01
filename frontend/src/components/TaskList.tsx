import { useAppStore, type TaskItem } from '../hooks/useStore';
import { toast } from 'react-toastify';
import { formatTime12h } from '../utils/time';

export default function TaskList({ tasks }: { tasks: TaskItem[] }) {
  const { updateTask, deleteTask } = useAppStore();
  if (!tasks.length) return <p className="text-center text-gray-500 py-8">No tasks yet.</p>;
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div key={task.id} className={'p-4 border rounded-lg bg-white ' + (task.isCompleted ? 'opacity-60' : '')}>
          <div className="flex gap-3">
            <input type="checkbox" checked={task.isCompleted} onChange={() => {
              const u = { ...task, isCompleted: !task.isCompleted };
              updateTask(u);
              fetch('/api/tasks/' + task.id, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(u) }).catch(()=>{});
            }} className="mt-1" />
            <div className="flex-1">
              <h3 className={'font-semibold text-lg ' + (task.isCompleted ? 'line-through' : '')}>{task.title}</h3>
              {task.description && <p className="text-sm text-gray-600">{task.description}</p>}
              <p className="text-xs text-gray-500 mt-1">⏰ {formatTime12h(task.dueTime)} IST · {task.priority}{task.reminderEnabled ? ' · 🔔' : ''}</p>
            </div>
            <button onClick={() => { deleteTask(task.id); fetch('/api/tasks/' + task.id, {method:'DELETE'}).catch(()=>{}); toast.success('Deleted'); }} className="text-red-600 text-sm">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
