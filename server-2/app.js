import express from "express";
import jwt from "jsonwebtoken";
import path from "path";
import http from "http";
import os, { platform } from "os";
import { verify } from "crypto";

const PORT = 3000;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import { router } from "./router/user.router.js";

app.use("/api", router);

app.listen(PORT, () => {
  console.log("http://localhost:", PORT);
});
