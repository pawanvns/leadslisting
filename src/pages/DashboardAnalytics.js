import React, { useEffect, useState, useContext } from 'react';
import DashboardLayout from './DashboardLayout';
import { AuthContext } from '../context/AuthContext';
import { Line } from 'react-chartjs-2';
import { Chart, LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip } from 'chart.js';
import { useAuth } from '../context/AuthContext';
import { businessApi } from '../services/api';

Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip);

const DashboardAnalytics = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState([]);
  const [range, setRange] = useState('daily');
  const [loading, setLoading] = useState(true);
  const [businesses, setBusinesses] = useState([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState(null);

  useEffect(() => {
    const fetchBusinesses = async () => {
      if (!user) return;
      const allBusinesses = await businessApi.fetchAll();
      const myBusinesses = allBusinesses.filter(
        b => String(b.userId) === String(user.id) ||
             String(b.userid) === String(user.id) ||
             String(b.ownerId) === String(user.id) ||
             String(b.ownerid) === String(user.id)
      );
      setBusinesses(myBusinesses);
      if (myBusinesses.length > 0) setSelectedBusinessId(myBusinesses[0].id);
    };
    fetchBusinesses();
  }, [user]);

  useEffect(() => {
    if (!selectedBusinessId) return;
    setLoading(true);
    fetch(`https://blistbackend.aihelth.com/blistserver/api/get_analytics.php?business_id=${selectedBusinessId}&range=${range}`)
      .then(res => res.json())
      .then(data => {
        setStats(data.data || []);
        setLoading(false);
      });
  }, [selectedBusinessId, range]);

  // Prepare data for Chart.js
  const periods = [...new Set(stats.map(s => s.period))];
  const eventTypes = ['view', 'click', 'lead', 'cta'];
  const colors = {
    view: 'rgba(54, 162, 235, 0.7)',
    click: 'rgba(255, 206, 86, 0.7)',
    lead: 'rgba(75, 192, 192, 0.7)',
    cta: 'rgba(255, 99, 132, 0.7)'
  };

  const datasets = eventTypes.map(type => ({
    label: type.charAt(0).toUpperCase() + type.slice(1),
    data: periods.map(period => {
      const found = stats.find(s => s.event_type === type && s.period === period);
      return found ? Number(found.total) : 0;
    }),
    fill: false,
    borderColor: colors[type],
    backgroundColor: colors[type],
    tension: 0.2
  }));

  const chartData = {
    labels: periods,
    datasets
  };

  return (
    <DashboardLayout>
      <h2>Analytics & Insights</h2>
      {businesses.length > 1 && (
        <div>
          <label>Business: </label>
          <select value={selectedBusinessId} onChange={e => setSelectedBusinessId(e.target.value)}>
            {businesses.map(biz => (
              <option key={biz.id} value={biz.id}>{biz.name}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label>Range: </label>
        <select value={range} onChange={e => setRange(e.target.value)}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div style={{ maxWidth: 800, margin: '40px auto' }}>
          <Line data={chartData} />
        </div>
      )}
      <div>
        <h3>What do these mean?</h3>
        <ul>
          <li><b>Views:</b> Page visits</li>
          <li><b>Clicks:</b> Phone/email clicks</li>
          <li><b>Leads:</b> Form submissions</li>
          <li><b>CTA:</b> Call-to-action conversions</li>
        </ul>
      </div>
    </DashboardLayout>
  );
};

export default DashboardAnalytics; 