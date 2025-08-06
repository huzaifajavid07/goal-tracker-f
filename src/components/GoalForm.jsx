import { useState } from 'react';

export default function GoalForm({ view }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Personal');
  const [due, setDue] = useState('');

  const handleAdd = () => {
    if (!title) return;

    const goals = JSON.parse(localStorage.getItem('goals') || '[]');
    goals.push({
      id: Date.now(),
      title,
      category,
      due,
      completed: false,
      view,
    });
    localStorage.setItem('goals', JSON.stringify(goals));
    setTitle('');
    setDue('');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <div className="goal-form">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Enter goal"
      />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Personal</option>
        <option>Work</option>
        <option>Fitness</option>
      </select>
      <input
        type="date"
        value={due}
        onChange={e => setDue(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
