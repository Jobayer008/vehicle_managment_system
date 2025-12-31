# Vehicle Rental Management API

This is a backend REST API built using **Node.js**, **Express**, **TypeScript**, and **PostgreSQL** for managing a vehicle rental system.  
The system supports **authentication**, **role-based access control**, **vehicle management**, and **booking management** using **JWT**.

---

## Features

- User authentication (Admin & Customer)
- JWT-based authorization
- Role-based access control
- Vehicle management (Admin only)
- Vehicle booking system
- Automatic price calculation based on rental duration
- Booking status management (active, cancelled, returned)

---

## Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT (JSON Web Token)
- bcryptjs

---

## Project Structure

src
├── config
│ ├── db.ts
│ └── index.ts
├── middleware
│ ├── auth.ts
│ └── logger.ts
├── modules
│ ├── auth
│ ├── booking
│ ├── user
│ └── vehicle
├── types
│ └── express
├── app.ts
└── server.ts


---

## Database Schema

### Users
- `id`
- `name`
- `email`
- `password`
- `phone`
- `role` (admin, customer)

### Vehicles
- `id`
- `vehicle_name`
- `type` (car, bike, van, SUV)
- `registration_number`
- `daily_rent_price`
- `availability_status` (available, booked)

### Bookings
- `id`
- `customer_id`
- `vehicle_id`
- `rent_start_date`
- `rent_end_date`
- `total_price`
- `status` (active, cancelled, returned)

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|------|--------|------------|
| POST | `/api/v1/auth/register` | Register user |
| POST | `/api/v1/auth/login` | Login user |

---

### Vehicles
| Method | Endpoint | Access | Description |
|------|--------|--------|------------|
| POST | `/api/v1/vehicles` | Admin | Add vehicle |
| GET | `/api/v1/vehicles` | Public | Get all vehicles |
| PUT | `/api/v1/vehicles/:id` | Admin | Update vehicle |
| DELETE | `/api/v1/vehicles/:id` | Admin | Delete vehicle |

---

### Bookings
| Method | Endpoint | Access | Description |
|------|--------|--------|------------|
| POST | `/api/v1/bookings` | Customer/Admin | Create booking |
| GET | `/api/v1/bookings` | Role-based | Admin: all, Customer: own |
| GET | `/api/v1/bookings/:bookingId` | Role-based | Get single booking |
| PUT | `/api/v1/bookings/:bookingId` | Role-based | Cancel or return booking |

---

## Booking Logic

- Vehicle must be **available** to book
- `total_price = daily_rent_price × number_of_days`
- Vehicle status updates to **booked** after booking
- Customer can cancel **before start date**
- Admin can mark booking as **returned**
- Vehicle becomes **available** after return

---

## Environment Variables

Create a `.env` file in the root directory:

PORT=8000
DATABASE_URL=postgresql_connection_string
JWT_SECRET=your_secret_key


---

## How to Run the Project

1. Install dependencies

2. Run database migrations / table creation

3. Start development server

4. Build for production

---

## Notes

- Follows modular architecture (route → controller → service)
- Uses PostgreSQL constraints for data integrity
- Error handling is centralized at controller level
- Designed for academic assignment purposes

---

## Author

**Sheikh Jobayer Ahmmed**  
Backend Development Assignment


