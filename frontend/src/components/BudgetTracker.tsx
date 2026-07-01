import { useState } from 'react';
import { useAppStore, type BudgetItem } from '../hooks/useStore';
import { toast } from 'react-toastify';

export default function BudgetTracker() {
  const { budgetItems, addBudgetItem, deleteBudgetItem } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [spent, setSpent] = useState('');
  const month = new Date().toISOString().substring(0, 7);
  const items = budgetItems.filter((b) => b.month === month);
  const total = items.reduce((s, b) => s + b.amount, 0);
  const spentTotal = items.reduce((s, b) => s + b.spent, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category.trim() || !amount) {
      toast.error('Fill required fields');
      return;
    }
    const item: BudgetItem = {
      id: crypto.randomUUID(),
      category: category.trim(),
      amount: parseFloat(amount),
      spent: parseFloat(spent) || 0,
      month,
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    addBudgetItem(item);
    toast.success('Budget added!');
    fetch('/api/budget', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    }).catch(() => {});
    setCategory('');
    setAmount('');
    setSpent('');
    setShowForm(false);
  };

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg border">
          <p className="text-sm">Budget</p>
          <p className="text-2xl font-bold text-blue-600">$${total.toFixed(2)}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg border">
          <p className="text-sm">Spent</p>
          <p className="text-2xl font-bold text-red-600">$${spentTotal.toFixed(2)}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border">
          <p className="text-sm">Left</p>
          <p className="text-2xl font-bold text-green-600">$${(total - spentTotal).toFixed(2)}</p>
        </div>
      </div>
      <button onClick={() => setShowForm(!showForm)} className="mb-4 bg-blue-600 text-white px-4 py-2 rounded-lg">
        {showForm ? 'Cancel' : '+ Add Budget'}
      </button>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-blue-50 p-4 rounded-lg mb-6 border grid grid-cols-2 gap-3">
          <input required placeholder="Category *" value={category} onChange={(e) => setCategory(e.target.value)} className="px-3 py-2 border rounded-lg" />
          <input required type="number" step="0.01" placeholder="Amount *" value={amount} onChange={(e) => setAmount(e.target.value)} className="px-3 py-2 border rounded-lg" />
          <input type="number" step="0.01" placeholder="Spent" value={spent} onChange={(e) => setSpent(e.target.value)} className="px-3 py-2 border rounded-lg" />
          <button type="submit" className="bg-blue-600 text-white py-2 rounded-lg">Add</button>
        </form>
      )}
      {items.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No budget items</p>
      ) : (
        items.map((item) => (
          <div key={item.id} className="p-4 border rounded-lg mb-3 bg-white">
            <div className="flex justify-between mb-2">
              <h3 className="font-bold">{item.category}</h3>
              <button onClick={() => { deleteBudgetItem(item.id); fetch('/api/budget/' + item.id, { method: 'DELETE' }).catch(() => {}); }} className="text-red-600 text-sm">Delete</button>
            </div>
            <div className="bg-gray-200 h-2 rounded-full mb-1">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: Math.min((item.spent / item.amount) * 100, 100) + '%' }} />
            </div>
            <p className="text-sm text-gray-600">${item.spent.toFixed(2)} / ${item.amount.toFixed(2)}</p>
          </div>
        ))
      )}
    </div>
  );
}
