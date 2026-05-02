import { useEffect, useState } from 'react';
import api from '../api';

const empty = { title: '', category: 'Cardio', duration: '', caloriesBurned: '', notes: '' };

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = () => api.get('/workouts').then(r => setWorkouts(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    if (editId) {
      await api.put(`/workouts/${editId}`, form);
      setEditId(null);
    } else {
      await api.post('/workouts', form);
    }
    setForm(empty);
    load();
  };

  const handleEdit = w => { setForm(w); setEditId(w._id); };
  const handleDelete = async id => { await api.delete(`/workouts/${id}`); load(); };

  return (
    <div style={{ padding: 24 }}>
      <h2>Workouts</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          {['Cardio', 'Strength', 'Flexibility', 'Other'].map(c => <option key={c}>{c}</option>)}
        </select>
        <input placeholder="Duration (min)" type="number" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} required />
        <input placeholder="Calories Burned" type="number" value={form.caloriesBurned} onChange={e => setForm({ ...form, caloriesBurned: e.target.value })} />
        <input placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
      </form>
      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Title</th><th>Category</th><th>Duration</th><th>Calories</th><th>Date</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {workouts.map(w => (
            <tr key={w._id}>
              <td>{w.title}</td><td>{w.category}</td><td>{w.duration} min</td>
              <td>{w.caloriesBurned || '-'}</td>
              <td>{new Date(w.date).toLocaleDateString()}</td>
              <td>
                <button onClick={() => handleEdit(w)}>Edit</button>{' '}
                <button onClick={() => handleDelete(w._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
