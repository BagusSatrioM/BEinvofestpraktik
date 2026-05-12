import Express from "express";

import { createEvent, deleteEvent, getEventById, getEvents, updateEvent } from "../controllers/eventController";

const router = Express.Router();

router.get("/", getEvents); //1. menampilkan data event
router.post("/", createEvent); //2. menyimpan data event
router.get("/:id", getEventById); //3. mengambil data event berdasarkan id
router.put("/:id", updateEvent); //4. mengupdate data event berdasarkan id
router.delete("/:id", deleteEvent); //5. menghapus data event berdasarkan id

export default router;