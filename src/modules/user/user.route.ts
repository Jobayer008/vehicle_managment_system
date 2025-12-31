import express, { Request, Response } from "express"
import { userControllers } from "./user.controller";
import auth from "../../middleware/auth";
import logger from "../../middleware/logger";


const router = express.Router();

// router.post("/",userControllers.createUser)
router.get("/",logger,auth("admin"),userControllers.getUser)
router.get("/:userId",auth("admin"),userControllers.getSingleUser)
router.put("/:userId",auth("admin","customer"),userControllers.updateUser)
router.delete("/:userId",auth("admin"), userControllers.deleteUser)


export const userRoutes = router;