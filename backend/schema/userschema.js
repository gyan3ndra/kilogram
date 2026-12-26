import mongoose, { mongo } from "mongoose";
import crypto from 'crypto'

const schema = mongoose.Schema({
    userid: {
        type: String,
        trim: true,
        unique: true,
        immutable: true,
        default: () => crypto.randomBytes(10).toString("hex")
    },
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
    },
    bio: {
        type: String,
        trim: true,
        default:'',
        maxlength:120
    },
    pfp: {
        type: String,
        trim: true,
        default:'',
    },
    username: {
        type: String,
        required: [true, "username is required"],
        trim: true,
        unique: true,
        minlength:[3,'username must contain at least 3 characters'],
        maxlength:[15,'username cannot exceed 15 characters']
    },
    password: {
        type: String,
        required: [true, "password is required"],
        trim: true,
    },
    created: {
        type: Date,
        default: Date.now,
        immutable: true
    }

})

const db = mongoose.model('user', schema)

export default db