const express = require('express');
const cors = require('cors');
const multer = require('multer');
const axios = require('axios');
require('./db');
const Analysis = require('./models/Analysis');

const app = express();
app.use(cors());

const upload = multer({ dest: 'uploads/' });

app.post('/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    // Send to AI engine
    const aiResponse = await axios.post('http://localhost:8000/analyze', {
      path: req.file.path
    });
    
    // Return AI result
    const aiData = aiResponse.data;

    await Analysis.create({
      status: aiData.status,
      confidence: aiData.confidence,
      ai_analysis: aiData.ai_analysis,
      metadata_count: aiData.metadata_found,
      reverse_hits: aiData.reverse_hits
    });

    res.json(aiData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI processing failed' });
  }
});

app.get('/history', async (req, res) => {
  const data = await Analysis.find().sort({ createdAt: -1 }).limit(20);
  res.json(data);
});

app.get('/analytics', async (req, res) => {
  const total = await Analysis.countDocuments();
  const fake = await Analysis.countDocuments({ status: 'fake' });
  const real = await Analysis.countDocuments({ status: 'real' });

  res.json({
    total,
    fake,
    real,
    fakePercentage: (fake / total) * 100 || 0
  });
});

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});