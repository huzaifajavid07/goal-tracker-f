import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GoalForm from './components/GoalForm';
import GoalList from './components/GoalList';
import Quote from './components/Quote';
import './App.css';
import { useState } from 'react';

function App() {
  const [view, setView] = useState('daily');

  return (
    <>
    <header>
      <Navbar />
      </header>
      <main className="main-content">
        <div className="app">
          <h1>Goal Tracker</h1>
          <div className="view-toggle">
            <button
              onClick={() => setView('daily')}
              className={view === 'daily' ? 'active' : ''}
            >
              Daily
            </button>
            <button
              onClick={() => setView('weekly')}
              className={view === 'weekly' ? 'active' : ''}
            >
              Weekly
            </button>
          </div>

          <GoalForm view={view} />
          <GoalList view={view} />
          <Quote />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
