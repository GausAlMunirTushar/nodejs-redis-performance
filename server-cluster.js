import express from "express";
import cluster from "node:cluster";
import { availableParallelism } from "node:os";
const app = express();

const numCPUs = availableParallelism();
console.log(numCPUs);

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`);

  // Fork workers.
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(`worker ${worker.process.pid} died`);
  });
} else {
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
}
