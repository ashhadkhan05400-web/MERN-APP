import express from 'express'
import { deleteUser , editUser , getAllUsers} from '../controllers/usercontroller.js'

const usersRoute = express.Router()

usersRoute.delete("/:id" , deleteUser)
usersRoute.put("/:id" , editUser)
usersRoute.get("/" , getAllUsers)


export default usersRoute