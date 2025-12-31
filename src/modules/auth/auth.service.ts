import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../../config/db";
import config from "../../config";

const registerUser = async (payload: Record<string,unknown>) => {
    const {name, email, password, phone, role} = payload;
  const hashed = await bcrypt.hash(password as string, 10);

  const result = await pool.query(
    `
    INSERT INTO users (name, email, password, phone, role)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
    `,
    [name, email, hashed, phone, role]
  );

  return result;
};

const loginUser = async (email: string, password: string) => {
  const userRes = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );

  const user = userRes.rows[0];
  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign(
    {id:user.id, name: user.name, email: user.email, role: user.role },
    config.jwtSecret as string,
    { expiresIn: "7d" }
  );

  delete user.password;

  return { token, user };
};
export const authService = {
    loginUser,registerUser
}