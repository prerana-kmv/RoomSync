const express = require('express');
const cors = require('cors');
const { init } = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// initialize database
init().then(() => console.log('DB initialized')).catch(err => console.error('DB init error', err));

app.use('/api/auth', require('./routes/auth'));

app.get('/', (req, res) => res.json({ ok: true, message: 'RoomSync server is running' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});