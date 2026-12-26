import express from 'express'
import { createServer } from 'http'
import { Server } from 'socket.io'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import accountRouter from './routes/account.js'
import chatRouter from './routes/chat.js'
import profileRouter from './routes/profile.js'
import cors from 'cors'
import userdb from './schema/userschema.js'
import messagedb from './schema/messageschema.js'
import cookieParser from 'cookie-parser'
import auth from './middleware/auth.js'
import { connect } from 'http2'
dotenv.config()
const app = express()

const httpServer = createServer(app)
const io = new Server(httpServer, {
    cors: {
        origin: ['https://kilogram-app.vercel.app', 'http://localhost:5173'],
        credentials: true
    }
})

io.on('connection', (socket) => {
    // console.log('user connected: ', socket.id)

    socket.on('join-room', (conversationid) => {
        socket.join(conversationid)
        // console.log('ROOM JOINED:', conversationid)
        // console.log('SOCKET ROOMS:', socket.rooms)
    })

    socket.on('leave-room', (conversationid) => {
        socket.leave(conversationid)
    })
    socket.on('send-message', async (message) => {
        const msg = await messagedb.create(message)
        // socket.emit('receive-message',msg)
        io.to(message.conversationid).emit('receive-message', msg)
    })
    socket.on('delete-message', async (message) => {
        // console.log('Message ID:', message._id)
        try {
            if (!message) return
            const deletedmsg = await messagedb.findByIdAndDelete({
                _id:message._id,
                conversationid:message.conversationid
            })
            if (!deletedmsg) {
                return io.to(message.conversationid).emit('receive-delete-message', { status: false })
            }
            // console.log('Deleted document:', deletedmsg)
            io.to(message.conversationid).emit('receive-delete-message', { status: true,messageid:deletedmsg._id })
        } catch (error) {
            console.log(error)
        }
    })
    socket.on('send-room-message', async (message) => {
        // socket.emit('receive-room-message',message)
        const msg = await messagedb.create(message)
        await msg.populate('senderid', '_id name username')
        io.to(message.conversationid).emit('receive-room-message', msg)
    })
})

app.use(cors({
    origin: ['http://localhost:5173', 'https://kilogram-app.vercel.app'],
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
app.use('/profile', profileRouter)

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
        const user = req.query.id ? await userdb.findOne({ _id: req.query.id }) : await userdb.findOne({ userid: req.user.userid })
        res.status(200).json(req.query.id ? { user, sender: req.user._id } : user)
    } catch (error) {
        res.status(500).json({ message: 'something went wrong' })
    }
})
app.get('/get-users', auth, async (req, res) => {
    // console.log(req.user.userid)
    try {
        const user = await userdb.find({
            _id: { $ne: req.user._id }
        })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: 'something went wrong' })
    }
})

httpServer.listen(3000)

