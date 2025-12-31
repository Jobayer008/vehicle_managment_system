import express, { NextFunction, Request, Response } from "express";
import initDB from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.route";
import { authRoutes } from "./modules/auth/auth.route";
import { vehicleRoutes } from "./modules/vehicle/vehicle.route";
import { bookingRoutes } from "./modules/booking/booking.route";

const app = express();

// parser
app.use(express.json());
// app.use(express.urlencoded());

// initializing DB
initDB();

// logger middleware

app.get("/", logger, (req: Request, res: Response) => {
  res.send("This is a vehicle management app!");
});


app.use("/api/v1/users",userRoutes)
app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/vehicles",vehicleRoutes)
app.use("/api/v1/bookings",bookingRoutes)


app.use((req:Request, res:Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

export default app;