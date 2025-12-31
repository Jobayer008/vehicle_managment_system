import express, { Request, Response } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth";
import logger from "../../middleware/logger";

const router = express.Router();

router.post("/", auth("admin", "customer"), bookingController.createBooking);
router.get("/", auth("admin", "customer"),bookingController.getBookings);
router.get("/:bookingId", auth("admin", "customer"), bookingController.getSingleBooking);
router.put(
  "/:bookingId",
  auth("admin", "customer"),
  bookingController.updateBooking
);
// router.delete("/:bookingId", auth("admin"), bookingController.deleteBooking);

export const bookingRoutes = router;
