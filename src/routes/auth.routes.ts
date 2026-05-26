import { Router } from "express";
import passport from "passport";

const router = Router();
router.get(
  "/google",

  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  }),
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    session: false,
  }),
  (req, res) => {
    console.log(req.user);

    res.send("Google login successful");
  },
);
export default router;
