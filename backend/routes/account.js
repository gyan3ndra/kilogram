import express from 'express'
import userdb from '../schema/userschema.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import auth from '../middleware/auth.js'
const router = express.Router()

router.post('/signup', async (req, res) => {
    try {
        const { firstname, lastname, password, username } = req.body
        if (!firstname || !lastname || !username || !password) {
            return res.status(400).json({ message: 'All fields are required' })
        }
        const name = `${firstname.trim()} ${lastname.trim()}`
        const user = await userdb.findOne({ username })
        if (user) {
            return res.json({ messsage: 'User already exists' })
        }
        const hashpassword = await bcrypt.hash(password, 5)
        await userdb.create({ name, password: hashpassword, username: username.trim() })
        res.status(201).json({ message: 'account created' })
    } catch (error) {
        res.status(500).json({ message: 'something went wrong' })
    }
})

router.post('/signin', async (req, res) => {
    try {
        const { password, username } = req.body
        // console.log(req.body)
        if (!username || !password) {
            return res.status(400).json({ message: 'All fields are required' })
        }
        const user = await userdb.findOne({ username })
        if (!user) {
            return res.status(404).json({ message: 'User does not exists' })
        }
        const match = await bcrypt.compare(password, user.password)
        if (!match) {
            return res.status(401).json({ message: 'Invalid password' })
        }
        const token = jwt.sign(
            {
                _id: user._id,
                userid: user.userid,
                role: 'user'
            },
            process.env.JWT_SECRET,
            { expiresIn: '5h' }
        )
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 5 * 60 * 60 * 1000,
            path: '/'
        })
        res.status(200).json({ message: 'logged in' })
    } catch (error) {
        // console.log(error)
        res.status(500).json({ message: 'something went wrong' })
    }
})

router.post('/logout', async (req, res) => {
    try {
        res.clearCookie('token', { path: '/' })
        return res.status(200).json({ message: 'logged out' })
    } catch (error) {
        return res.status(500).json({ message: 'something went wrong' })
    }
})

router.post('/check-username', async (req, res) => {
    try {
        const { username } = req.body
        const user = new userdb({ username })

        try {
            await user.validate(['username'])
        } catch (error) {
            console.log(error)
            return res.status(400).json({
                message: error.errors.username?.message || 'Invalid username'
            })
        }
        const existing = await userdb.findOne({ username })
        if (existing) {
            return res.status(409).json({ message: 'Username is already taken' })
        }
        res.status(200).json({ status:true })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'something went wrong' })
    }
})

export default router