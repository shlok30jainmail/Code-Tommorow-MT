import express from "express";
import cors from "cors";


const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // For parsing application/json
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded



// import files
import categoryRoute from '../src/api/routes/categoryRoute.js'

// routers

app.use("/api",categoryRoute)





export default app;