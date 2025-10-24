const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors'); 

const app = express();
const port = 2000;

app.use(cors());
app.use(express.json());

// Connecting to the databse
let db = new sqlite3.Database('Team.db', (err) => {
    if (err) {
      console.error(err.message);
    }
    console.log('Connected to the Team database');
});

// making sure  server is running
app.get('/', (req, res) => {
    res.send('Welcome to the server!');
  });  

//  Fetching whole team data from database
app.get("/team", (req, res) => {
	
	const query = "SELECT * FROM Team"; 
	db.all(query, [], (err, rows) => {
	  if (err) {
		console.error("Database error:", err.message);
		return res.status(500).json({ error: "Database error" });
	  }
	  // If no users found
	  if (rows.length === 0) {
		return res.status(404).json({ message: "No data found" });
	  }
	  return res.status(200).json(rows); 
	});
  });


// fetching data by id
app.get('/team/:id', (req, res) => {
  const { id } = req.params;
  const query = "SELECT * FROM Team WHERE id = ?";
  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).send({ error: "Database fetch error" });
    }
    if (!row) {
      return res.status(404).send({ error: "User not found" });
    }
    res.send(row);
  });
});


// Adding A new Member 
app.post('/team', (req, res) => {
  const { name, designation, phone, email, accessLevel } = req.body;
  console.log("Request Body:", req.body);

  // Check for required fields only
  if (!name || !email ) {
      return res.status(400).send({ error: 'Please enter your name and email, and accessLevel' });
  }

  // Use default values for optional fields
  const query = 'INSERT INTO team (name, designation, phone, email, accessLevel) VALUES (?, ?, ?, ?, ?)';
  db.run(query, [name, designation || 'not defined', phone || 'not defined', email, accessLevel || 'user'], function (err) {
      if (err) {
          return res.status(500).send({ error: 'Database insert error' });
      }
      return res.send({ 
          message: "User  added successfully",
          user: { id: this.lastID, name, designation: designation || 'not defined', email, phone: phone || 'not defined', accessLevel: accessLevel || 'user' },
      });
  });
});

// updating the existing user
app.put('/team/edit/:id', (req, res) => {
  const id = req.params.id;
  const { name, designation, phone, email, accessLevel } = req.body;

  // Check if the required fields are present
  if (!name || !email || !accessLevel) {
      return res.status(400).send({ error: 'Please enter your name, email, and accessLevel' });
  }

  // Use default values for optional fields
  const query = 'UPDATE team SET name = ?, designation = ?, phone = ?, email = ?, accessLevel = ? WHERE id = ?';
  db.run(query, [name, designation || 'not defined', phone || 'not defined', email, accessLevel, id], function (err) {
      if (err) {
          return res.status(500).send({ error: 'Database update error' });
      }
      return res.send({ 
          message: "User  updated successfully",
          user: { id, name, designation: designation || 'not defined', email, phone: phone || 'not defined', accessLevel },
      });
  });
  
});

// DELETE route for deleting a user
app.delete('/team/delete/:id', (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).send({ error: 'User ID is required' });
  }

  const query = 'DELETE FROM Team WHERE id = ?';
  db.run(query, [id], function (err) {
    if (err) {
      return res.status(500).send({ error: 'Database deletion error' });
    }

    if (this.changes === 0) {
      return res.status(404).send({ error: 'User not found' });
    }

    return res.send({ message: 'User deleted successfully' });
  });
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
