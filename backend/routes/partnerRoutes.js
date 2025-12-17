import express from "express";
import {
  registerPartner,
  loginPartner,
  getAllPartners,
  approvePartner,
  rejectPartner
} from "../controller/partnerController.js";

const router = express.Router();

router.post("/register", registerPartner);
router.post("/login", loginPartner);

// Admin
router.get("/all", getAllPartners);
router.put("/approve/:id", approvePartner);
router.put("/reject/:id", rejectPartner);

export default router;


