
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();



const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const usersRoute = require("./routes/users");
app.use("/api/users", usersRoute);


// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Connect to MongoDB
// mongoose.connect(process.env.MONGO_URI)
//    .then(() => {
  //  console.log('MongoDB connected');
  //  app.listen(5000, () => console.log('Server running on port 5000'));})
 //   .catch((err) => console.log('Mongo error:', err));
    ////////



