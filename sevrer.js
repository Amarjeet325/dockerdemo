const express = require('express');
const app = express();
const port = 5500;

// Middleware to parse JSON bodies
app.use(express.json());

// Sample route
app.get('/', (req, res) => {
  res.send([
    {name: 'John', age: 30, city: 'New York'},
    {name: 'Jane', age: 25, city: 'Los Angeles'},
    {name: 'Bob', age: 35, city: 'Chicago'},
    {name: 'Alice', age: 28, city: 'Miami'},
    {name: 'Mike', age: 32, city: 'Seattle'}

  ]);
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
}); 


// C:\Users\amarjeet patel\Desktop\dockerdemo>docker run --name democonatiner -p 5500:5500  -v "C:\Users\amarjeet patel\Desktop\dockerdemo:/app" dockerdemo
// C:\Users\amarjeet patel\Desktop\dockerdemo>docker build -t dockerdemo .