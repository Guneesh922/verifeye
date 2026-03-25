'use client';
import axios from 'axios';
import { useState } from 'react';

export default function Upload() {
  const [result, setResult] = useState(null);

  const handleUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.post(
        'http://localhost:5000/analyze',
        formData
      );

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload Image</h2>
      <input type="file" onChange={handleUpload} />

      {result && (
        <div style={{ marginTop: 20 }}>
          <p><strong>Status:</strong> {result.status}</p>
          <p><strong>Confidence:</strong> {result.confidence}%</p>
          <p><strong>AI Analysis:</strong> {result.ai_analysis || result.analysis || result.message}</p>
          <p><strong>Metadata Count:</strong> {result.metadata_found}</p>
          <p><strong>Reverse Hits:</strong> {result.reverse_hits}</p>
        </div>
      )}
    </div>
  );
}