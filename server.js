import express from "express";

const app = express();

app.get("/", (req, res) => {
  let sum = 0;
  for (let i = 0; i < 100_000; i++) {
    sum += i;
  }
  res.json({
    message: sum,
  });
});

app.listen(4400, () => {
  console.log("Server is running on port 4400");
});
