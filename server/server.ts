import "dotenv/config";
import express, { Request, Response } from 'express';
import cors from "cors";
import connectDB from "./config/db.js";
import dns from "node:dns";

const app = express();


// Fix MongoDB Atlas DNS resolution
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Connect to MongoDB
await connectDB()

// Middleware
app.use(cors())
app.use(express.json());

const port = process.env.PORT || 5000;

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});