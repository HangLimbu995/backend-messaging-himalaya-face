require("dotenv").config();
const express = require("express");
const nodemailer = require("nodemailer");
const {
  newsletterSubscription,
  contactFormSubmission,
} = require("./emailController");
const { emailLimiter } = require("./utils");

const app = express();
app.set("trust proxy", 1); // trust first proxy

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Email Service is running");
});
app.post("/api/newsletter", emailLimiter, newsletterSubscription);
app.post("/api/contact-form", emailLimiter, contactFormSubmission);

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log("Server running on ", port);
});
