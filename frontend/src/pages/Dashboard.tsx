import { useState } from 'react';
import { useAppStore } from '../hooks/useStore';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import BudgetTracker from '../components/BudgetTracker';

export default function Dashboard() {
  const { tasks } = useAppStore();
  const [activeTab, setActiveTab] = useState<'work' | 'personal' | 'budget'>('work');
  const [showForm, setShowForm] = useState(false);
  const workTasks = tasks.filter((t) => t.category === 'work');
  const personalTasks = tasks.filter((t) => t.category === 'personal');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-4">
          <img src="/logo.svg" alt="myPlan" className="h-16" />
          <div>
            <h1 className="text-3xl font-bold">myPlan</h1>
            <p className="text-white text-sm">Monitor and manage your daily activities</p>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="flex border-b">
            {(['work','personal','budget'] as const).map((tab) => (
              <button key={tab} onClick={() => { setActiveTab(tab); setShowForm(false); }}
                className={`flex-1 py-4 font-semibold ${activeTab===tab?'bg-blue-600 text-white':'text-gray-700 hover:bg-gray-100'}`}>
                {tab==='work'?`Work (${workTasks.length})`:tab==='personal'?`Personal (${personalTasks.length})`:'Budget'}
              </button>
            ))}
          </div>
          <div className="p-6">
            {activeTab==='work' && (<>
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">Work Tasks</h2>
                <button onClick={()=>setShowForm(!showForm)} className="bg-blue-600 text-white px-4 py-2 rounded-lg">{showForm?'Cancel':'+ Add Task'}</button>
              </div>
              {showForm && <TaskForm category="work" onClose={()=>setShowForm(false)} />}
              <TaskList tasks={workTasks} />
            </>)}
            {activeTab==='personal' && (<>
              <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">Personal Tasks</h2>
                <button onClick={()=>setShowForm(!showForm)} className="bg-green-600 text-white px-4 py-2 rounded-lg">{showForm?'Cancel':'+ Add Task'}</button>
              </div>
              {showForm && <TaskForm category="personal" onClose={()=>setShowForm(false)} />}
              <TaskList tasks={personalTasks} />
            </>)}
            {activeTab==='budget' && <BudgetTracker />}
          </div>
        </div>
      </main>
    </div>
  );
}
