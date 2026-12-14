import auth from '../middleware/auth.js'
import express from 'express'

const router = express.Router()


router.get('/send-message',async (req,res)=>{
    res.status(201).json({message:'hello'})
})

export default router