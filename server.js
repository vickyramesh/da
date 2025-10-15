
const express = require('express'); 
const mysql = require('mysql2'); 
const cors = require('cors'); 
const app = express(); 
const port = 3000; 
 
app.use(express.json()); 
app.use(cors());  
 
const db = mysql.createConnection({ 
  host: 'localhost', 
  user: 'root', 
  password: 'v1e2e3r4A-', // Your MySQL root password 
  database: 'users', 
  port:3306 // Your MySQL database name 
}); 
 
db.connect(function(err) { 
  if (err) { 
    console.log('Error connecting to MySQL:', err); 
    return; 
  } 
  console.log('Connected to MySQL'); 
}); 
 
app.post('/users', function(req, res) { 
  const { name, email } = req.body; // now also read id 
 
  const query = 'INSERT INTO new_table (name, email) VALUES (?, ?)'; 
   
  db.query(query, [ name, email], function(err, result) { 
    if (err) { 
      console.log('Error inserting user:', err); 
      res.status(500).send('Error inserting user'); 
    } else { 
      res.send({  
        message: 'User added successfully', 
                  }); 
    } 
  }); 
}); 
 
app.get('/users', function(req, res) { 
  const query = 'SELECT * FROM new_table'; 
  db.query(query, function(err, results) { 
    if (err) { 
      console.log('Error retrieving users:', err); 
      res.status(500).send('Error retrieving users'); 
    } else { 
      res.json(results); 
    } 
  }); 
}); 
 
app.put('/users/:id', function(req, res) { 
  const { id } = req.params; 
  const { name, email } = req.body; 
  const query = 'UPDATE new_table SET name = ?, email = ? WHERE id = ?'; 
  db.query(query, [name, email, id], function(err) { 
    if (err) { 
      console.log('Error updating user:', err); 
      res.status(500).send('Error updating user'); 
    } else { 
      res.send('User updated successfully'); 
    } 
  }); 
}); 
app.delete('/users/:id', function(req, res) { 
const { id } = req.params; 
const query = 'DELETE FROM new_table WHERE id = ?'; // fixed table name 
db.query(query, [id], function(err) { 
if (err) { 
console.log('Error deleting user:', err); 
res.status(500).send('Error deleting user'); 
} else { 
res.send('User deleted successfully'); 
} 
}); 
}); 
app.listen(port, function() { 
console.log(`Server running on http://localhost:${port}`); 
}); 
