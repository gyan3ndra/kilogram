import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import accountRouter from './routes/account.js'
import cors from 'cors'
dotenv.config()
const app = express()

app.use(cors(
    {origin:['http://localhost:5173']}
))
try {
    await mongoose.connect(process.env.MONGO_URL)
} catch (error) {
    console.log(error)
}
app.use(express.json()); 
app.use('/account',accountRouter)

app.post('/',(req,res)=>{
    res.json({message:'hello'})
})

app.listen(3000)

