require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const bcrypt = require("bcrypt");
const jsonwebtoken = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const sec = process.env.JWT_SECRET || "default_secret";

// Connect to SQLite database
const db = new sqlite3.Database("./demodb1.db", (err) => {
  if (err) {
    console.error("Error connecting to the database:", err.message);
  } else {
    console.log("Connected to the SQLite database.");
  }
});


app.post("/register", async (req, res) => {
	try {
	  const { username, password } = req.body;
  
	  if (!username || !password) {
		return res.status(400).json({ error: "Username and password are required" });
	  }
  
	  // Check if the user already exists
	  const checkQuery = "SELECT * FROM user WHERE username = ?";
	  const existingUser = await new Promise((resolve, reject) => {
		db.get(checkQuery, [username], (err, row) => {
		  if (err) reject(err);
		  resolve(row);
		});
	  });
  
	  if (existingUser) {
		return res.status(400).json({ error: "Username already exists" });
	  }
  
	  // Hash the password
	  const hashedPassword = bcrypt.hashSync(password, 10);
  
	  // Insert the new user into the database
	  const insertQuery = "INSERT INTO user (username, password) VALUES (?, ?)";
	  await new Promise((resolve, reject) => {
		db.run(insertQuery, [username, hashedPassword], (err) => {
		  if (err) reject(err);
		  resolve();
		});
	  });
  
	  return res.status(201).json({ message: "User registered successfully" });
	} catch (err) {
	  console.error("Error during registration:", err.message);
	  return res.status(500).json({ error: "An internal server error occurred" });
	}
  });
  
// Login route (POST): Authenticate the user and return token
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const query = "SELECT * FROM user WHERE username = ?";
  db.get(query, [username], (err, row) => {
    if (err) {
      console.error("Database error:", err.message);
      return res.status(500).json({ error: "Database error" });
    }

    if (row && bcrypt.compareSync(password, row.password)) {
      const token = jsonwebtoken.sign({ username: row.username }, sec, { expiresIn: "1h" });
      return res.status(200).json({ validation: true, token });
    } else {
      return res.status(401).json({ validation: false, error: "Invalid credentials" });
    }
  });
});

// Get All Users Route (GET): Fetch all registered users
app.get("/users", (req, res) => {
	// Modify the query to include id and password
	const query = "SELECT id, username, password FROM user"; 
  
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
  
  app.delete("/delete/:id", (req, res) => {
	const { id } = req.params;
  
	// Log the id to ensure it's being passed correctly
	console.log("Trying to delete user with ID:", id);
  
	// SQL query to delete the user by id
	const query = "DELETE FROM user WHERE id = ?";
  
	db.run(query, [id], function (err) {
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
  

  app.put('/updatePassword', (req, res) => {
	const { username, newPassword } = req.body;
  
	if (!username || !newPassword) {
		return res.status(400).send({ error: 'Enter Username and new password...' });
	}
  
	const hashedPassword = bcrypt.hashSync(newPassword, 10); // Hash the password
  
	// SQL query to update the user's password
	const query = 'UPDATE user SET password = ? WHERE username = ?';

	db.run(query, [hashedPassword, username], function (err) {
		if (err) {
			return res.status(500).send({ error: 'Database update error' });
		}
		 // If no rows were updated, the user was not found
		 if (this.changes === 0) {
			return res.status(404).send({ error: 'User not found' });
		  }
	  
		  return res.send({ success: true, message: 'Password updated successfully' });
		});
	  });
  
  
// Start the server
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});


// const os = require('os');
// console.log(os.cpus().length)