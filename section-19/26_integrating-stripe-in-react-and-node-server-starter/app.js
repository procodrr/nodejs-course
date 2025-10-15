import express from "express";
import courses from "./courses.json" with { type: "json" };
import cors from "cors";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  })
); 

app.get("/", (req, res) => {
  res.json(courses);
});

app.listen(4000, () => {
  console.log("Server started");
});
