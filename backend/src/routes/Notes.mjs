import express from "express";
import { createNote, deleteNotes, getAllNotes, updateNotes ,fetchNotes} from "../Controller/notes.mjs";
import rater from '../Middleware/ratelimiter.mjs';

const router = express.Router();


router.get('/',rater,getAllNotes);

router.post('/',rater,createNote);

router.delete('/:id',deleteNotes);

router.put('/:id',updateNotes);

router.get('/:id',fetchNotes);


export default router