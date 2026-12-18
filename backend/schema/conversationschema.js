import mongoose from 'mongoose'

const conversationSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['private', 'room'],
        default: 'private'
    },
    participants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }]
}, { timestamps: true })

export default mongoose.model('conversation', conversationSchema)