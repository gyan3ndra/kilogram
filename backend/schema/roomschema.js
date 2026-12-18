import mongoose from 'mongoose'

const roomschema = mongoose.Schema({
    conversationid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'conversation',
        required:true,
        unique:true
    },
    roomname:{
        type:String,
        trim:true,
        required:true
    },
    roomcode:{
        type:String,
        trim:true,
        required:true
    },
    ownerid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }],

},{timestamps:true})

const db = mongoose.model('room',roomschema)

export default db