import { Router } from "express";
import { ClubController } from "../controllers/ClubController";

const router = Router();

router.get("/", ClubController.getAll);

router.get("/:id", ClubController.getById);

export default router;