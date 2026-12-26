import express from "express";
import { getAllLaptop, getLaptopById, createLaptop, updatedLaptop, deleteLaptop } from '../controllers/laptopController.js';
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();


router.get("/", getAllLaptop);
router.get("/:id", getLaptopById);

// Admin only routes
router.post("/", authMiddleware, adminMiddleware, createLaptop);
router.put("/:id", authMiddleware, adminMiddleware, updatedLaptop);
router.delete("/:id", authMiddleware, adminMiddleware, deleteLaptop);


export default router;
