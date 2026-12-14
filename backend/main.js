import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import accountRouter from './routes/account.js'
import chatRouter from './routes/chat.js'
import cors from 'cors'
import userdb from './schema/userschema.js'
import cookieParser from 'cookie-parser'
import auth from './middleware/auth.js'
dotenv.config()
const app = express()

app.use(cors({
    origin: ['http://localhost:5173'],
    credentials: true
}
))
try {
    await mongoose.connect(process.env.MONGO_URL)
} catch (error) {
    console.log(error)
}
app.use(cookieParser())
app.use(express.json());
app.use('/account', accountRouter)
app.use('/chat', chatRouter)

app.post('/', (req, res) => {
    res.json({ message: 'hello' })
})

app.get('/check-auth', auth, (req, res) => {
    // console.log(req.user)
    res.status(200).json({
        authenticated: true,
        user: req.user
    })
})
app.get('/get-user', auth, async (req, res) => {
    try {

        const user = req.query.id ? await userdb.findOne({_id:req.query.id}) : await userdb.findOne({userid:req.user.userid})
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message:'something went wrong'})
    }
})
app.get('/get-users', auth, async (req, res) => {
    // console.log(req.user.userid)
    try {
        const user = await userdb.find({})
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message:'something went wrong'})
    }
})

app.listen(3000)

