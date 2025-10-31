const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Sample data (replace with a real database later)
let supportTickets = [
  { id: 1, title: 'Login Issue', status: 'Open', priority: 'High', createdAt: new Date() },
  { id: 2, title: 'Feature Request', status: 'In Progress', priority: 'Medium', createdAt: new Date() },
];

// API Routes
app.get('/api/tickets', (req, res) => {
  res.json(supportTickets);
});

app.post('/api/tickets', (req, res) => {
  const newTicket = {
    id: supportTickets.length + 1,
    ...req.body,
    status: 'Open',
    createdAt: new Date()
  };
  supportTickets.push(newTicket);
  res.status(201).json(newTicket);
});

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('public'));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'public', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
