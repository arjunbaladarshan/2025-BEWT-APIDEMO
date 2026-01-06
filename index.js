const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");
const Student = require("./models/Student");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://newuser1:NewUser001@cluster0.26xlz28.mongodb.net/addressbook"
  )
  .then(() => {
    app.get("/home", (req, res) => {
      res.send("Welcome home");
    });

    app.post("/login", async (req, res) => {
      const data = await User.find({
        email: req.body.email,
        password: req.body.password,
      });
      if (data.length > 0) {
        const token = await jwt.sign(
          { id: data._id, email: data.email },
          "mysecretkey"
        );
        res.send(token);
      } else {
        res.send("Invalid");
      }
    });

    app.get("/users", async (req, res) => {
      try {
        await jwt.verify(req.body.token, "mysecretkey");
        const data = await User.find();
        res.json(data);
      } catch (e) {
        res.send("Unauthorized");
      }
    });

    app.get("/users/emailverified/:status", async (req, res) => {
      const data = await User.find({ isEmailVerified: req.params.status });
      res.json(data);
    });

    app.get("/users/:id", async (req, res) => {
      const data = await User.findOne({ _id: req.params.id });
      res.json(data);
    });

    app.delete("/users/:id", async (req, res) => {
      const data = await User.deleteOne({ _id: req.params.id });
      res.json(data);
    });

    app.post("/users", async (req, res) => {
      const data = new User(req.body);
      const ans = await data.save();
      res.send(ans);
    });

    app.put("/users/:id", async (req, res) => {
      const ans = await User.findByIdAndUpdate(req.params.id, req.body);
      res.send(ans);
    });

    app.get("/students", async (req, res) => {
      const data = await Student.find();
      res.json(data);
    });

    app.listen(3000, () => {
      console.log("server started @ 3000");
    });
  });
