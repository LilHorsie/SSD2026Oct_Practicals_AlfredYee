
const express = require('express');

const app = express();

const PORT = 3000;


const student = {
  name: "Alex",
  hobbies: ["coding", "reading", "cycling"],
  intro: "Hi, I'm Alex, a Year 2 student passionate about building APIs!"
};

const favouriteFoods = ["Chicken Rice", "Ramen", "Tacos"];

app.get('/', (req, res) => {
  console.log('GET / requested');
  res.send('Welcome to Homework API');
});


app.get('/intro', (req, res) => {
  console.log('GET /intro requested');
  res.send(student.intro);
});


app.get('/name', (req, res) => {
  console.log('GET /name requested');
  res.send(student.name);
});


app.get('/hobbies', (req, res) => {
  console.log('GET /hobbies requested');
  res.json(student.hobbies);
});

app.get('/food', (req, res) => {
  console.log('GET /food requested');
  res.json(favouriteFoods);
});

app.get('/student', (req, res) => {
  console.log('GET /student requested');
  res.json(student);
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});