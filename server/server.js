const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    service: 'BloodConnect Backend',
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  return res.json({
    success: true,
    message: 'Login successful (demo response).',
    user: {
      id: 1,
      name: 'Demo User',
      email,
      role: 'requester',
    },
  });
});

app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  return res.json({
    success: true,
    message: 'Signup successful (demo response).',
    user: {
      id: 2,
      name,
      email,
      role: 'requester',
    },
  });
});

app.use(express.static(path.join(__dirname, '..')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`BloodConnect backend is running on http://localhost:${PORT}`);
});
