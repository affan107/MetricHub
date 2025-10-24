const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const http = require("http");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

let db = new sqlite3.Database('credentials.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the credentials database');
});

// Secret key for JWT
const JWT_SECRET = '/;CNcnbe,n*jSxt?QG:YKnKCF`+xjOtH+*By-l{?|s;*Znj#O5Cf7fY:^drNjs2'; 

// Route to handle the root endpoint
app.get('/', (req, res) => {
  res.send('Welcome to the login server!');
});

// Route to validate password and generate JWT
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM credentials WHERE email = ?';
  db.get(query, [email], (err, row) => {
    if (err) {
      res.status(500).send({ error: 'Database query error' });
      return;
    }
    if (row && bcrypt.compareSync(password, row.password)) {
      // Generate JWT
      const token = jwt.sign({ email: row.email }, JWT_SECRET, { expiresIn: '1h' });
      res.send({ validation: true, token });
    } else {
      res.send({ validation: false });
    }
  });
});


//  Fetch all the credntials from database
app.get("/credentials", (req, res) => {
	// Modify the query to include id and password
	const query = "SELECT * FROM credentials"; 
	db.all(query, [], (err, rows) => {
	  if (err) {
		console.error("Database error:", err.message);
		return res.status(500).json({ error: "Database error" });
	  }
	  // If no users found
	  if (rows.length === 0) {
		return res.status(404).json({ message: "No users found" });
	  }
	  return res.status(200).json(rows); // Send all user data (id, username, password)
	});
  });
  

// Route to add a user with hashed password
app.put('/addUser', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
      return res.status(400).send({ error: 'Email and password are required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10); // Hash the password

  const query = 'INSERT INTO credentials (email, password) VALUES (?, ?)';
  db.run(query, [email, hashedPassword], function (err) {
      if (err) {
          return res.status(500).send({ error: 'Database insert error' });
      }
      return res.send({ success: true, userId: this.lastID });
  });
});


// Middleware to verify JWT
const authenticateJWT = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1]; // Get token from Authorization header
  if (token) {
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.sendStatus(403); // Forbidden
      }
      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401); // Unauthorized
  }
};

// Example of a protected route
app.get('/protected', authenticateJWT, (req, res) => {
  res.send('This is a protected route');
});


// Delete credentials od any user from database
app.delete("/delete", (req, res) => {
	const { email } = req.body;
  
	// Log the email to ensure it's being passed correctly
	console.log("Trying to delete user with email:", email);
  
	// SQL query to delete the user by id
	const query = "DELETE FROM credentials WHERE email = ?";
  
	db.run(query, [email], function (err) {
	  if (err) {
		console.error("Error executing query:", err);
		return res.status(500).json({ error: "Error deleting user" });
	  }
	  // Log the number of changes to check if any rows were deleted
	  console.log(`Deleted rows: ${this.changes}`);
	  // If no rows were deleted, user not found
	  if (this.changes === 0) {
		return res.status(404).json({ error: "User not found" });
	  }
	  // If a row was deleted, respond with success
	  return res.status(200).json({ message: "User deleted successfully" });
	});
  });

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});




