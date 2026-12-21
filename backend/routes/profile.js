import express from 'express'
import auth from '../middleware/auth.js'
import userdb from '../schema/userschema.js'
const router = express.Router()

router.patch('/edit', auth, async (req, res) => {
    try {
        const user = req.user._id
        const { name, username, bio } = req.body
        if (!username?.trim() || !name?.trim()) {
            return res.status(404).json({ message: 'name and username are required' })
        }
        const updateduser = await userdb.findByIdAndUpdate(
            user,
            {
                name: name.trim(),
                username: username.trim(),
                bio: bio?.trim() || ''
            },
            { returnDocument: 'after', runValidators: true }
        )

        if (!updateduser) {
            return res.status(404).json({
                message: 'User not found'
            })
        }
        res.status(200).json({ message: 'edited',user:updateduser })
    } catch (error) {
        res.status(500).json({ message: 'something went wrong while editing' })
    }
})

export default router