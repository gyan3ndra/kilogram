import auth from '../middleware/auth.js'
import express from 'express'
import conversationdb from '../schema/conversationschema.js'
import messagedb from '../schema/messageschema.js'
import roomdb from '../schema/roomschema.js'

const router = express.Router()

router.get('/get-message', auth, async (req, res) => {
    try {
        const conversationid = req.query.conversationid
        // console.log(conversationid)
        if (!conversationid) {
            return res.status(400).json({ message: 'No conversation id found' })
        }
        const messages = await messagedb.find({ conversationid }).populate('senderid', 'name username').sort({ sendAt: 1 })
        res.status(200).json(messages)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'something went wrong' })
    }
})
router.get('/get-conversation', auth, async (req, res) => {
    try {
        const senderid = req.user._id
        const receiverid = req.query.receiverid
        let conversation = await conversationdb.findOne({
            participants: {
                $all: [senderid, receiverid],
                $size: 2
            }
        })
        if (!conversation) {
            conversation = await conversationdb.create({
                participants: [senderid, receiverid]
            })

        }
        res.status(200).json({ conversationid: conversation._id })
    } catch (error) {
        res.status(500).json({ message: 'something went wrong' })
    }
})
router.get('/get-all-convo', auth, async (req, res) => {
    try {
        const conversations = await conversationdb.find({ participants: req.user._id, type: 'private' }).populate('participants', '_id name username')
        // console.log(conversations,req.user._id)
        const users = conversations.map(conversation =>
            conversation.participants.find(
                user => user._id.toString() !== req.user._id.toString()
            )
        )
        res.status(200).json(users)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'something went wrong' })
    }
})
router.post('/send-message', auth, async (req, res) => {
    try {
        const { receiverid, message } = req.body
        const conversationid = req.query.conversationid
        if (!receiverid || !message?.trim() || !conversationid) {
            return res.status(400).json({ message: 'Invalid input' })
        }
        const senderid = req.user._id
        // let conversation = await conversationdb.findOne({
        //     participants: {
        //         $all: [senderid, receiverid],
        //         $size: 2
        //     }
        // })
        // if (!conversation) {
        //     conversation = await conversationdb.create({
        //         participants: [senderid, receiverid]
        //     })

        // }
        await messagedb.create({
            senderid,
            receiverid,
            message,
            conversationid
        })
        res.status(201).json({ message: 'sent!' })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'something went wrong' })
    }
})

router.get('/get-rooms', auth, async (req, res) => {
    try {
        const user = req.user._id
        const roomid = req.query.roomid
        const rooms = roomid ? await roomdb.findOne({ _id: roomid, members: user }) : await roomdb.find({ members: user })
        // console.log(rooms,roomid)
        res.status(200).json(roomid ? { rooms, user } : rooms)
    } catch (error) {
        res.status(500).json({ message: 'something went wrong while fetching rooms' })
    }
})


router.post('/create-room', auth, async (req, res) => {
    try {
        const ownerid = req.user._id
        const { roomcode, roomname } = req.body
        if (!roomcode || !roomname) {
            return res.status(400).json({ message: 'invalid room data' })
        }
        const conversation = await conversationdb.create({
            type: 'room',
            participants: [ownerid]
        })
        const room = await roomdb.create({
            conversationid: conversation._id,
            ownerid,
            roomname,
            roomcode,
            members: [ownerid]
        })
        res.status(201).json({ message: 'room created', room })
    } catch (error) {
        res.status(500).json({ message: 'failed to create room' })
    }
})

router.post('/check-roomcode', auth, async (req, res) => {
    try {
        const { roomid, roomcode } = req.body
        if (!roomid || !roomcode) {
            return res.status(401).json({ message: 'invalid password' })
        }
        const room = await roomdb.findOne({ _id: roomid })
        if (room.roomcode !== roomcode) {
            return res.status(401).json({ message: 'invalid password' })
        }
        res.status(200).json({ message: 'joining room...' })
    } catch (error) {
        res.status(500).json({ message: 'something went wrong' })
    }
})
router.get('/check-room-member', auth, async (req, res) => {
    try {
        const user = req.user._id
        const roomid = req.query.roomid
        if (!roomid) return res.status(400).json({ message: 'no room id found' })
        const room = await roomdb.findOne({ _id: roomid })
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }
        const isMember = room.members.some(
            member => member.toString() === user.toString()
        )
        if (!isMember) {
            return res.status(403).json({
                message: 'You are not a member of this room'
            })
        }
        res.status(200).json({ message: 'joining room...' })
    } catch (error) {
        res.status(500).json({ message: 'something went wrong' })
    }
})
router.get('/join-room', auth, async (req, res) => {
    try {
        const user = req.user._id
        const roomcode = req.query.roomcode
        if (!roomcode) {
            return res.status(400).json({ message: 'invalid roomcode' })
        }
        const room = await roomdb.findOne({ roomcode })
        if (!room) {
            return res.status(404).json({ message: 'No Room found' });
        }
        await conversationdb.findByIdAndUpdate(room.conversationid, { $addToSet: { participants: user } })
        await roomdb.findByIdAndUpdate(room._id, { $addToSet: { members: user } })
        res.status(200).json({ message: 'joining room...' })
    } catch (error) {
        res.status(500).json({ message: 'something went wrong' })
    }
})

export default router