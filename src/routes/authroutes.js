import express from 'express'
import { signupController } from '../controllers/authcontroller.js'

const authRoute = express.Router()
authRoute.post("/signup" , signupController)

export default authRoute