import express, { Request, Response } from "express";

const app = express();

const PORT = 3000;

// Home route
app.get("/", (req: Request, res: Response) => {
    res.send("Calculator API is running");
});

// Addition API
app.get("/add", (req: Request, res: Response) => {

    const num1 = Number(req.query.num1);
    const num2 = Number(req.query.num2);

    const result = num1 + num2;

    res.json({
        operation: "addition",
        num1,
        num2,
        result
    });
});

// Subtraction API
app.get("/sub", (req: Request, res: Response) => {

    const num1 = Number(req.query.num1);
    const num2 = Number(req.query.num2);

    const result = num1 - num2;

    res.json({
        operation: "subtraction",
        num1,
        num2,
        result
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
