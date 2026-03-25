'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function History() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/history')
      .then(res => setData(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>History</h2>
      {data.map((item, i) => (
        <div key={i} style={{ borderBottom: '1px solid #ccc', paddingBottom: 10, marginBottom: 10 }}>
          <p><strong>Status:</strong> {item.status}</p>
          <p><strong>Confidence:</strong> {item.confidence}%</p>
        </div>
      ))}
    </div>
  );
}