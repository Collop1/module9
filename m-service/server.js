const express = require("express"); 
const app = express(); 
let dbConnect = require("./dbConnect");
let userRoutes = require('./routes/userRoutes'); 
let postRoutes = require('./routes/postRoutes');
let commentRoutes = require('./routes/commentRoutes');
let likeRoutes = require('./routes/likeRoutes');
let vehicleRoutes = require('./routes/vehicleRoutes');
require("dotenv").config();

// parse requests of content-type - application/json
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "Welcome to my MongoDB application." });
});

// connect to routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/likes', likeRoutes);
app.use('/api/vehicles', vehicleRoutes);

// set port, listen for requests
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}.`);
});