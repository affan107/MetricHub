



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

//  Fetching team data from database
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

// Adding A new Member 
app.post('/team', (req, res) => {

    const { name, designation, phone, email, accessLevel } = req.body;
    console.log("Request Body:", req.body);

  if (!name || !designation || !phone || !email || !accessLevel) {
      return res.status(400).send({ error: 'PLease Enter your name, phone number, email & accessLevel' });
  }

  const query = 'INSERT INTO Team (name,designation, phone, email, accessLevel) VALUES (?, ?, ?, ?, ?)';
  db.run(query, [name, designation, phone, email, accessLevel], function (err) {
      if (err) {
          return res.status(500).send({ error: 'Database insert error' });
      }
      return res.send({ 
        message: "User added successfully",
        user: { id: this.lastID, name, designation, email, phone, accessLevel },
       });
  });
});

// Deleting a member


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
