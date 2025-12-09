const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const Patient = require("./Patient");

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb+srv://tvini2195_db_user:7VBu7yiMlACLUADa@cluster0.ps0zqb5.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.error("MongoDB Connection Error:", err));

app.post("/register", async (req, res) => {
    try {
        const patient = new Patient(req.body);
        await patient.save();
        res.json({ message: "Patient Registered Successfully!" });
    } catch (error) {
        console.error("Saving Error:", error);
        res.json({ message: "Server Error while saving data" });
    }
});

app.listen(5000, () => console.log("Server running on port 5000"));