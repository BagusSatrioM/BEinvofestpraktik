import Express from "express";

import { createCategory, deleteCategory, getCategoryById, getCategories, updateCategory } from "../controllers/categoryController";

const router = Express.Router();

router.get("/", getCategories);
router.post("/", createCategory);
router.get("/:id", getCategoryById);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;