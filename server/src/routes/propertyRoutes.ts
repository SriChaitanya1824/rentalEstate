import { Router } from "express";
import {
  createProperty,
  deleteProperty,
  getProperties,
  updateProperty,
} from "../controllers/propertyController.js";

const router = Router();

router.get("/", getProperties);
router.get("/:id", getProperties);
router.post("/", createProperty);
router.put("/:id", updateProperty);
router.delete("/:id", deleteProperty);

export default router;
