const express = require('express');
const app = express();
const cors=require("cors");
const bodyParser = require("body-parser");
app.use(bodyParser.json({ limit: "50mb" }));
//Import the mongoose module
var mongoose = require('mongoose');

//Set up default mongoose connection
var mongoDB = 'mongodb://localhost:27017/sohail2_db';
mongoose.connect(mongoDB, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connection to DB successful'));

//Get the default connection
var db = mongoose.connection;

//Bind connection to error event (to get notification of connection errors)
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
///db work
// Define schema

// Compile model from schema
const Students = require("./models/students");
const Attendance = require("./models/attandence");
const Marks = require("./models/marks");
const user = require("./models/userPage")

app.use(cors({
    'allowedHeaders': ['Authorization', 'Content-Type', 'enctype', 'Accept'],
    'origin': '*',
    'methods': 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    'preflightContinue': false
}));
// let students = [];
// get all.......................
app.get("/getall", async(req, res, next) => {
    var std = await Students.find();
    res.send(std);
});

// get by name ........................
app.get("/getbyid", async(req, res) => {
    var std = await Students.findOne({ _id: req.query.id });

    res.send(std);
})
app.get("/getAttendance", async(req, res) => {
        var std = await Attendance.find();

        res.send(std);
    })
    // get marks
app.get("/getmarks", async(req, res) => {
        var std = await Marks.find();

        res.send(std);
    })
    // add object in Array.apply............
app.post("/post", async(req, res, next) => {
    var std = new Students({
        rollno: req.body.rollno,
        name: req.body.name,
        fathername: req.body.fathername,
        class: req.body.class,
        group: req.body.group,
        teachername: req.body.teachername,
        address:req.body.address,

    })
    var result = await std.save();
    res.send(result);

});
// signup PAGE;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
app.post("/signup", async(req, res) => {
    var result = await user.findOne({email:req.body.email});
if(result){
    res.send({success:false,message:"This email already exists"});
    return;
}
    var std = new user({
        firstname:req.body.firstname,
        lastname:req.body.firstname,
        dob:req.body.dob,
        email: req.body.email,
        password: req.body.password,
       

    })
    var result = await std.save();
    res.send(result);

});
// login;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;

app.post("/login", async(req, res) => {

    var result = await user.findOne({email:req.body.email,password:req.body.password});
    var obj={};
    if(result){
        obj={success:true,result:result,message:"Successfully login"};
    }
    else {
        obj={success:false,result:result,message:"Invalid login details"};
    }
 res.send(obj);

});
app.post("/addAttendace", async(req, res, next) => {

    var prevAttnd = await Attendance.findOne({ student: req.body.studentId, "date": { $eq: req.body.date } });
    if (!prevAttnd) {
        var std = new Attendance({
            date: req.body.date,
            student: req.body.studentId,
            name: req.body.name

        })
        var result = await std.save();
        res.json(result)
    } else res.json({ message: "This student record for this date already exist" });

});

// add marks
app.post("/addmarks", async(req, res, next) => {
    var std = new Marks({
        name: req.body.name,
        student: req.body.studentId,
        class: req.body.class,
        totalmarks: req.body.totalmarks,

    })
    var result = await std.save();
    res.send(result);

});

// updata name...............
app.post("/update", async(req, res, next) => {
    var std = await Students.findOne({ _id: req.query.id })
    if (std) {
        std.name = req.body.name;
        std.fathername = req.body.fathername;
        std.class = req.body.class;
        std.group = req.body.group;
        std.teachername = req.body.teachername;
        std.address = req.body.address;
        await std.save();
        res.send(std);

    } else res.send("Not found")
});
// for delete oprat
app.delete("/delete", async(req, res, next) => {
    var std = await Students.deleteOne({ _id: req.query.id });
    if (std) {
        res.send(std);
    } else {
        res.send("not found");
    }
});
app.delete("/deletAtandece", async(req, res, next) => {
    var std = await Attendance.deleteOne({ _id: req.query.id });
    if (std) {
        res.send(std);
    } else {
        res.send("not found");
    }
});

app.listen(4000, () => console.log("task is done"));