import mongoose, { mongo, Mongoose } from "mongoose";

const schema = mongoose.Schema({
    conversationid: {
        type: mongoose.Schema.Types.ObjectId,
        trim: true,
    },
    senderid: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'user',
        trim: true,
    },
    receiverid: {
        type: mongoose.Schema.Types.ObjectId,
        trim: true,
        default:null
    },
    message: {
        type: String,
        required: true,
        trim: true
    },
    read: {
        type: Boolean,
        default: false
    },
    sendAt: {
        type: Date,
        default: Date.now,
    }

})

schema.index({ conversationid: 1, sendAt: -1 })

const db = mongoose.model('message', schema)

export default db