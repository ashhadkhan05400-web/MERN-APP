import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDb from './db/connectdb.js'
import authRoute from './routes/authroutes.js'
import usersRoute from './routes/usersroute.js'



dotenv.config()
const app = express()
const PORT = process.env.PORT || 5500


app.use(express.json())
app.use(cors({
    origin : ['http://localhost:5500', 'http://127.0.0.1:5500'],
}))

app.use("/api/auth" , authRoute)
app.use("/api/users" , usersRoute)


app.listen(PORT , () => {
    console.log(`Server is listening on ${PORT}`);
    connectDb()
})