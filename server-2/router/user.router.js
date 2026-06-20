import express from "express";
const router = express.Router();

import { SignUp } from "../controller/user.controller.js";

router.get("/signup", SignUp);

export { router };
