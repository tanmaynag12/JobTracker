import express from "express";
import dotenv from "dotenv";
dotenv.config();
import applicationRoutes from "./routes/application.routes";
import authRoutes from "./routes/auth.routes";
import session from "express-session";
import passport from "passport";

import "./passport/google.strategy";

const app = express();
app.use(express.json());
app.use(
  session({
    secret: "jobtracker-secret",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.initialize());

app.use("/applications", applicationRoutes);
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
