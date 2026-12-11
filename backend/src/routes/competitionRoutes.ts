import { Router } from "express";
import { CompetitionController } from "../controllers/CompetitionController";

const router = Router();

router.get("/", CompetitionController.getAll);

router.get("/:id/clubs/:season", CompetitionController.getClubs);

router.get("/:id", CompetitionController.getById);

export default router;