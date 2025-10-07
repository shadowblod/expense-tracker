import './App.css';
import ThemeToggleButton from './components/ThemeToggleButton';
import { useState } from 'react';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: ''
  });

  
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Play sound when Add button is clicked
    const audio = new Audio('/sounds/coin.mp3');
    audio.volume = 0.6;
    audio.play();

    const newTransaction = {
      id: Date.now(),
      ...formData,
      amount: parseFloat(formData.amount)
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setFormData({ title: '', amount: '', date: '' });
  };

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };
  const income = transactions
    .filter(tx => tx.amount > 0)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const expense = transactions
    .filter(tx => tx.amount < 0)
    .reduce((acc, tx) => acc + tx.amount, 0);

  const balance = income + expense;


  
  

  return (
    <>
  {/* <img src="/robo.png" alt="" /> */}
      <div className="main">
        <nav>
          <h1>Expense Tracker</h1>
          <ThemeToggleButton />
        </nav>
        <section className="form">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="transaction title"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="amount"
              placeholder="amount e.g...(500 or -200)"
              value={formData.amount}
              onChange={handleChange}
              required
            />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <button type="submit">Add</button>
          </form>
        </section>

        <div className="cards">
          <div className="card">
            <h1>Income</h1>
            <p id="Income">₹{income.toFixed(2)}</p>
          </div>
          <div className="card">
            <h1>Expense</h1>
            <p id="Expense">₹{Math.abs(expense).toFixed(2)}</p>
          </div>
          <div className="card">
            <h1>Balance</h1>
            <p id="balance">₹{balance.toFixed(2)}</p>
          </div>
        </div>

        <section className="transactions">
  {transactions.map(tx => (
    <div className="card" key={tx.id}>
      <h3>{tx.title}</h3>
      <p>₹{tx.amount}</p>
      <p>{tx.date}</p>
      <button onClick={() => handleDelete(tx.id)}> Delete</button>
    </div>
  ))}
</section>
      </div>
      <img src="/robo.png" alt="" />
    </>
  );
}

export default App;