import { useState } from 'react';
import './App.css';
import PortfolioCard from './componens/Portfoliocard';

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`app-bg ${theme}`}>
      <button className="global-toggle-btn" onClick={toggleTheme}>
        {theme === 'light' ? '☀' : '☾'} Toggle theme
      </button>
      <PortfolioCard theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}

export default App;