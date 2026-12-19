const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hi Hi Hi Hi Hi Hi Hi Hi Hi Hi Hi Hi Hi!");
});

// Define route for About Page
app.get("/about", (req, res) => {
 res.send("About Page");
});

// Define route for Contact Page
app.get("/contact", (req, res) => {
 res.send("Contact Page");
});

app.listen(PORT, () => {
console.log(`Server is running on http://localhost:${PORT}`);
});

//cd .\Practical01\PartA_Lab\