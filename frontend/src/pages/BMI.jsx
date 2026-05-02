import { useState } from 'react';

export default function BMI() {
  const [form, setForm] = useState({ weight: '', height: '' });
  const [bmi, setBmi] = useState(null);

  const calculate = e => {
    e.preventDefault();
    const h = form.height / 100;
    const result = (form.weight / (h * h)).toFixed(1);
    setBmi(result);
  };

  const getCategory = bmi => {
    if (bmi < 18.5) return { label: 'Underweight', color: '#42a5f5' };
    if (bmi < 25) return { label: 'Normal', color: '#66bb6a' };
    if (bmi < 30) return { label: 'Overweight', color: '#ffa726' };
    return { label: 'Obese', color: '#ef5350' };
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 24 }}>
      <h2>BMI Calculator</h2>
      <form onSubmit={calculate}>
        <input placeholder="Weight (kg)" type="number" value={form.weight}
          onChange={e => setForm({ ...form, weight: e.target.value })} required /><br /><br />
        <input placeholder="Height (cm)" type="number" value={form.height}
          onChange={e => setForm({ ...form, height: e.target.value })} required /><br /><br />
        <button type="submit">Calculate</button>
      </form>
      {bmi && (() => {
        const cat = getCategory(parseFloat(bmi));
        return (
          <div style={{ marginTop: 24, padding: 16, background: cat.color, borderRadius: 8, color: '#fff' }}>
            <h3>BMI: {bmi}</h3>
            <p>{cat.label}</p>
          </div>
        );
      })()}
    </div>
  );
}
