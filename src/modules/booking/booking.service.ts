import jwt, { JwtPayload } from "jsonwebtoken";
import { pool } from "../../config/db";
import config from "../../config";

const getUserFromToken = (authorization: string) => {
  const token = authorization.split(" ")[1];
  return jwt.verify(token as string, config.jwtSecret as string) as JwtPayload;
};

const createBooking = async (
  payload: Record<string, unknown>,
  authorization: string
) => {
  const { vehicle_id, rent_start_date, rent_end_date } = payload;
  const user = getUserFromToken(authorization);

  const startDate = new Date(rent_start_date as string);
  const endDate = new Date(rent_end_date as string);

  if (endDate <= startDate) {
    throw new Error("Invalid rental period");
  }

  const days =
    (endDate.getTime() - startDate.getTime()) /
    (1000 * 60 * 60 * 24);

  const vehicleRes = await pool.query(
    `SELECT daily_rent_price, availability_status FROM vehicles WHERE id=$1`,
    [vehicle_id]
  );

  if (vehicleRes.rowCount === 0) throw new Error("Vehicle not found");
  if (vehicleRes.rows[0].availability_status !== "available")
    throw new Error("Vehicle not available");

  const total_price = Number(vehicleRes.rows[0].daily_rent_price) * days;

  const bookingRes = await pool.query(
    `
    INSERT INTO bookings
      (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status)
    VALUES ($1,$2,$3,$4,$5,'active')
    RETURNING *
    `,
    [user.id, vehicle_id, rent_start_date, rent_end_date, total_price]
  );

  await pool.query(
    `UPDATE vehicles SET availability_status='booked' WHERE id=$1`,
    [vehicle_id]
  );

  return bookingRes.rows[0];
};

const getBookings = async (authorization: string) => {
  const user = getUserFromToken(authorization);

  if (user.role === "admin") {
    const res = await pool.query(`SELECT * FROM bookings`);
    return res.rows;
  }

  const res = await pool.query(
    `SELECT * FROM bookings WHERE customer_id=$1`,
    [user.id]
  );
  return res.rows;
};

const getSingleBooking = async (id: string, authorization: string) => {
  const user = getUserFromToken(authorization);

  const res = await pool.query(`SELECT * FROM bookings WHERE id=$1`, [id]);
  if (res.rowCount === 0) throw new Error("Booking not found");

  const booking = res.rows[0];
  if (user.role !== "admin" && booking.customer_id !== user.id) {
    throw new Error("Unauthorized");
  }

  return booking;
};

const updateBooking = async (
  bookingId: string,
  status: string,
  authorization: string
) => {
  const user = getUserFromToken(authorization);

  const res = await pool.query(`SELECT * FROM bookings WHERE id=$1`, [
    bookingId,
  ]);
  if (res.rowCount === 0) throw new Error("Booking not found");

  const booking = res.rows[0];

  
  if (status === "cancelled") {
    if (user.role !== "customer")
      throw new Error("Only customer can cancel");

    if (new Date() >= new Date(booking.rent_start_date))
      throw new Error("Cannot cancel after start date");
  }


  if (status === "returned" && user.role === "admin") {
    await pool.query(
      `UPDATE vehicles SET availability_status='available' WHERE id=$1`,
      [booking.vehicle_id]
    );
  }

  const updated = await pool.query(
    `UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *`,
    [status, bookingId]
  );

  return updated.rows[0];
};

export const bookingService = {
  createBooking,
  getBookings,
  getSingleBooking,
  updateBooking,
};
