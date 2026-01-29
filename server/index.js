const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const projectRoutes = require("./routes/projectRoutes"); // ✅ IMPORTANT
const clientRoutes = require("./routes/clientRoutes");
const contactRoutes = require("./routes/contactRoutes");
const subscriberRoutes = require("./routes/subscriberRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROUTE MIDDLEWARE
app.use("/projects", projectRoutes);
app.use("/clients", clientRoutes);
app.use("/contacts", contactRoutes);
app.use("/subscribers", subscriberRoutes);


app.get("/", (req, res) => {
    res.send("API is running...");
});

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.listen(5000, () => {
    console.log("Server started on port 5000");
});
