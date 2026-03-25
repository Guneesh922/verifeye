'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/analytics')
      .then(res => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Analytics</h2>
      <p><strong>Total:</strong> {data.total}</p>
      <p><strong>Fake:</strong> {data.fake}</p>
      <p><strong>Real:</strong> {data.real}</p>
      <p><strong>Fake %:</strong> {data.fakePercentage.toFixed(2)}%</p>
    </div>
  );
}