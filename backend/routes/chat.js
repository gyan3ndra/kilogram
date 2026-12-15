import auth from '../middleware/auth.js'
import express from 'express'
import conversationdb from '../schema/conversationschema.js'
import messagedb from '../schema/messageschema.js'

const router = express.Router()

router.get('/get-message', auth, async (req, res) => {
    try {
        const conversationid = req.query.conversationid
        if(!conversationid){
            return res.status(400).json({message:'No conversation id found'})
        }
        const messages = await messagedb.find({conversationid}).sort({ sendAt: 1 })
        res.status(200).json(messages)
    } catch (error) {
        res.status(500).json({message:'something went wrong'})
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
        res.status(200).json({conversationid:conversation._id})
    } catch (error) {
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
        res.status(201).json({ message:'sent!'})

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'something went wrong' })
    }
})

export default router