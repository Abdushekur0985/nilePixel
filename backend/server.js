import express from "express";
import cors from "cors";
import mysql from "mysql2";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const port = 8081; // usually frontend uses 3000, so use 8081 for backend

const db = mysql.createConnection({
  host: "localhost",
  user: "abdushekur",
  password: "abdushekur",
  database: "database1",
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to database:", err);
  } else {
    console.log("✅ Connected to database");
  }
});

app.post("/signup", (req, res) => {
  const sql = "INSERT INTO signup(`name`, `email`, `password`) VALUES (?)";
  const values = [req.body.fullname, req.body.email, req.body.password];

  db.query(sql, [values], (err, result) => {
    if (err) {
      console.error("❌ Error inserting data:", err);
      res.status(500).send("Error inserting data");
    } else {
      console.log("✅ Data inserted successfully");
      res.status(200).send("Data inserted successfully");
    }
  });
});

// login endpoint


app.post("/login", (req, res) => {
    const { email, password } = req.body;
  
    const sql = "SELECT * FROM signup WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, data) => {
      if (err) {
        console.error("❌ Error checking login:", err);
        return res.status(500).send("Server error");
      }
      if (data.length > 0) {
        console.log("✅ Login successful for:", email);
        return res.status(200).json({ message: "Login successful", user: data[0] });
      } else {
        console.log("⚠️ Invalid credentials for:", email);
        return res.status(401).json({ message: "Invalid email or password" });
      }
    });
  });

app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});
