import { useEffect, useState } from 'react';
import api from '../api';

const empty = { name: '', calories: '', protein: '', carbs: '', fat: '', mealType: 'Breakfast' };

export default function Meals() {
  const [meals, setMeals] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.get('/meals').then(r => setMeals(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    if (editId) {
      await api.put(`/meals/${editId}`, form);
      setEditId(null);
    } else {
      await api.post('/meals', form);
    }
    setForm(empty);
    load();
  };

  const handleEdit = m => { setForm(m); setEditId(m._id); };
  const handleDelete = async id => { await api.delete(`/meals/${id}`); load(); };

  return (
    <div style={{ padding: 24 }}>
      <h2>Meals</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
        <input placeholder="Meal Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <select value={form.mealType} onChange={e => setForm({ ...form, mealType: e.target.value })}>
          {['Breakfast', 'Lunch', 'Dinner', 'Snack'].map(t => <option key={t}>{t}</option>)}
        </select>
        <input placeholder="Calories" type="number" value={form.calories} onChange={e => setForm({ ...form, calories: e.target.value })} required />
        <input placeholder="Protein (g)" type="number" value={form.protein} onChange={e => setForm({ ...form, protein: e.target.value })} />
        <input placeholder="Carbs (g)" type="number" value={form.carbs} onChange={e => setForm({ ...form, carbs: e.target.value })} />
        <input placeholder="Fat (g)" type="number" value={form.fat} onChange={e => setForm({ ...form, fat: e.target.value })} />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Name</th><th>Type</th><th>Calories</th><th>Protein</th><th>Carbs</th><th>Fat</th><th>Date</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {meals.map(m => (
            <tr key={m._id}>
              <td>{m.name}</td><td>{m.mealType}</td><td>{m.calories}</td>
              <td>{m.protein || '-'}</td><td>{m.carbs || '-'}</td><td>{m.fat || '-'}</td>
              <td>{new Date(m.date).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleEdit(m)}>Edit</button>{' '}
                <button onClick={() => handleDelete(m._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
