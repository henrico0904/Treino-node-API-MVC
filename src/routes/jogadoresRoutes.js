import express from "express"
import {getAllJogadores, getById, createJogador, deleteJogador, updateJogador} from "../controllers/jogadoresController.js"

const router = express.Router()

router.get("/", getAllJogadores);
router.get("/id:", getById)
router.post("/",createJogador )
router.delete("/id:", deleteJogador)
router.put("/id:", updateJogador)


export default router;