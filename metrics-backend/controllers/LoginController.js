const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('../config/dbConfig');
const { JWT_SECRET } = require('../config/jwtConfig');


const loginUser = (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM credentials WHERE email = ?';
  db.get(query, [email], (err, row) => {
    if (err) {
      return res.status(500).send({ error: 'Database query error' });
    }
    if (row && bcrypt.compareSync(password, row.password)) {
      const token = jwt.sign({ email: row.email }, JWT_SECRET, { expiresIn: '1h' });
      return res.send({ validation: true, token });
    } else {
      return res.send({ validation: false });
    }
  });
};

// Fetch all credentials
const getAllUsers = (req, res) => {
  const query = 'SELECT * FROM credentials';
  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (rows.length === 0) {
      return res.status(404).json({ message: 'No users found' });
    }
    return res.status(200).json(rows);
  });
};

// Add a user
const addUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ error: 'Email and password are required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const query = 'INSERT INTO credentials (email, password) VALUES (?, ?)';

  db.run(query, [email, hashedPassword], function (err) {
    if (err) {
      return res.status(500).send({ error: 'Database insert error' });
    }
    return res.send({ success: true, userId: this.lastID });
  });
};

// Delete a user
const deleteUser = (req, res) => {
  const { email } = req.body;

  const query = 'DELETE FROM credentials WHERE email = ?';
  db.run(query, [email], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Error deleting user' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.status(200).json({ message: 'User deleted successfully' });
  });
};


module.exports = { loginUser, getAllUsers, addUser, deleteUser };

