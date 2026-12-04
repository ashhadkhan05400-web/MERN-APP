import express from 'express'
import { deleteUser , editUser , getAllUsers , loginUserCheck} from '../controllers/usercontroller.js'

const usersRoute = express.Router()

usersRoute.delete("/:id" , deleteUser)
usersRoute.put("/:id" , editUser)
usersRoute.get("/" , getAllUsers)
usersRoute.put("/" , loginUserCheck)


export default usersRoute