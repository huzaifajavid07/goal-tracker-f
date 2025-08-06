import { useEffect, useState } from 'react';

export default function GoalList({ view }) {
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const load = () => {
      const all = JSON.parse(localStorage.getItem('goals') || '[]');
      setGoals(all.filter(g => g.view === view));
    };
    load();
    window.addEventListener('storage', load);
    return () => window.removeEventListener('storage', load);
  }, [view]);

  const toggleComplete = id => {
    const updated = goals.map(g =>
      g.id === id ? { ...g, completed: !g.completed } : g
    );
    save(updated);
  };

  const editGoal = (id, newTitle) => {
    const updated = goals.map(g =>
      g.id === id ? { ...g, title: newTitle } : g
    );
    save(updated);
  };

  const removeGoal = id => {
    const updated = goals.filter(g => g.id !== id);
    save(updated);
  };

  const save = updated => {
    localStorage.setItem(
      'goals',
      JSON.stringify([
        ...JSON.parse(localStorage.getItem('goals') || '[]').filter(
          g => g.view !== view
        ),
        ...updated,
      ])
    );
    setGoals(updated);
  };

  const completed = goals.filter(g => g.completed).length;

  return (
    <div className="goal-list">
      <div className="progress">
        Progress: {completed}/{goals.length}
        <div className="bar">
          <div
            className="fill"
            style={{ width: `${(completed / goals.length) * 100 || 0}%` }}
          ></div>
        </div>
      </div>

      <ul>
        {goals.map(g => (
          <li key={g.id} className={g.completed ? 'completed' : ''}>
            <input
              type="checkbox"
              checked={g.completed}
              onChange={() => toggleComplete(g.id)}
            />
            <EditableText text={g.title} onSave={newText => editGoal(g.id, newText)} />
            <span className="category">{g.category}</span>
            {g.due && (
              <span
                className={`due ${
                  new Date(g.due) < new Date() && !g.completed ? 'overdue' : ''
                }`}
              >
                {g.due}
              </span>
            )}
            <button onClick={() => removeGoal(g.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EditableText({ text, onSave }) {
  const [edit, setEdit] = useState(false);
  const [value, setValue] = useState(text);

  if (edit)
    return (
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        onBlur={() => {
          setEdit(false);
          onSave(value);
        }}
        autoFocus
      />
    );

  return <span onClick={() => setEdit(true)}>{text}</span>;
}
