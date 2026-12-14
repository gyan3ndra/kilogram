import jwt from 'jsonwebtoken'

const auth = (req, res, next) => {
    // console.log(req.cookies)
    try {

        const token = req.cookies.token
        if (!token) {
            return res.status(401).json({ message: 'token expired' })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = {
            _id:decoded._id,
            userid: decoded.userid,
            role: decoded.role
        }
        next()
    } catch (error) {
        res.status(401).json({ message: 'invalid token' })
    }
}

export default auth