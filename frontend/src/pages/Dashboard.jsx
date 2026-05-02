import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    api.get('/workouts').then(r => setWorkouts(r.data));
    api.get('/meals').then(r => setMeals(r.data));
  }, []);

  const totalCaloriesBurned = workouts.reduce((s, w) => s + (w.caloriesBurned || 0), 0);
  const totalCaloriesEaten = meals.reduce((s, m) => s + (m.calories || 0), 0);

  const chartData = workouts.slice(0, 7).map(w => ({
    name: w.title,
    duration: w.duration,
    calories: w.caloriesBurned || 0,
  }));

  return (
    <div style={{ padding: 24 }}>
      <h2>Welcome, {user?.name} 👋</h2>
      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <div style={{ padding: 16, background: '#e0f7fa', borderRadius: 8, flex: 1 }}>
          <h4>Calories Burned</h4>
          <p style={{ fontSize: 28 }}>{totalCaloriesBurned} kcal</p>
        </div>
        <div style={{ padding: 16, background: '#fce4ec', borderRadius: 8, flex: 1 }}>
          <h4>Calories Eaten</h4>
          <p style={{ fontSize: 28 }}>{totalCaloriesEaten} kcal</p>
        </div>
        <div style={{ padding: 16, background: '#f3e5f5', borderRadius: 8, flex: 1 }}>
          <h4>Total Workouts</h4>
          <p style={{ fontSize: 28 }}>{workouts.length}</p>
        </div>
      </div>
      <h3>Recent Workouts</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="duration" fill="#42a5f5" name="Duration (min)" />
          <Bar dataKey="calories" fill="#ef5350" name="Calories" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
