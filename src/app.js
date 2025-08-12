import express from "express";
import cors from "cors";


const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // For parsing application/json
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded



// import files
import categoryRoute from '../src/api/routes/categoryRoute.js'
import serviceRoute from '../src/api/routes/serviceRoute.js'
import servicePriceRoute from '../src/api/routes/servicePriceRoute.js'
import userRoute from '../src/api/routes/userRoute.js'


// routers

app.use("/api",categoryRoute)
app.use("/api",serviceRoute)
app.use("/api",servicePriceRoute)
app.use("/api",userRoute)






export default app;