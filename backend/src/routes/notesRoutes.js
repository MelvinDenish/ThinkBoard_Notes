import express from "express";
import { createNotes, deleteNotes, getNotes, updateNotes , getNoteById } from "../controllers/notesController.js";  
const router = express.Router();
router.get("/" , getNotes);
router.post("/" , createNotes);
router.delete("/:id" , deleteNotes);
router.put("/:id" , updateNotes);
router.get("/:id" , getNoteById);
export default router;