import express from "express";
import {
  registerPartner,
  loginPartner,
  getAllPartners,
  approvePartner,
  rejectPartner,
  getAvailablePartners,
} from "../controller/partnerController.js";
import { requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// REGISTER & LOGIN
router.post("/register", registerPartner);
router.post("/login", loginPartner);

// Customer-facing list of approved partners
router.get("/available", getAvailablePartners);

// Admin: list all partners (requires admin role)
router.get("/", requireAdmin, getAllPartners);

// ADMIN ACTIONS (require admin role)
router.put("/approve/:id", requireAdmin, approvePartner);
router.put("/reject/:id", requireAdmin, rejectPartner);

export default router;



