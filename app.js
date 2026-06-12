import express from "express";
const app = express();
export default app;

import employeesRouter from "#api/employees";
app.use(express.json());

app.get("/", (req, res) => {
    res.send("welcome to the fullstack employees API");
});

app.use("/employees", employeesRouter);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).send("Internal Server Error");
});
