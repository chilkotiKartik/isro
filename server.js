const express = require('express');
const app = express();

app.use(express.json());

// Mock registered participants
const registeredParticipants = [
  { username: "cosmic_coder" },
  { username: "agent_nebula" },
  { username: "space_hacker" },
  { username: "quantum_queen" },
  { username: "binary_boss" },
];

app.get('/api/registered-participants', (req, res) => {
  res.json(registeredParticipants);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});