const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const port = 5000;

app.get('/', (req, res) => {
  res.json({ message: 'Backend works!' });
});

app.get('/about', (req, res) => {
  res.json({ message: 'This is my backend' });
});

app.post('/register', (req, res) => {
  const { name, email, pass } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Name is required' });
  }

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  if (!email.includes('@')) {
    return res.status(400).json({ message: 'Invalid email' });
  }

  if (!pass) {
    console.log('Password failed');
    return res.status(400).json({ message: 'Password is required' });
  }

  if (pass.length < 6) {
    console.log('Password too short');
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  return res.status(201).json({
    message: `Hello ${name}, your email is ${email}`,
    user: { name, email }
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});