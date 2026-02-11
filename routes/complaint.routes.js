import express from "express";
import {
  getAllComplaints,
  getComplaintById,
  addComplaint,
  updateComplaint,
  deleteComplaint
} from "../controllers/complaint.controller.js";

import auth from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", getAllComplaints);
router.get("/:id", getComplaintById);
router.post("/", addComplaint);
router.put("/:id", auth, updateComplaint);
router.delete("/:id", auth, deleteComplaint);

export default router;
