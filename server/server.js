import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import conectDb from './db.js'
import Route from './Routers/Routers.js'


const app = express()
dotenv.config()
app.use(cors())
app.use(express.json())
app.use("/users",Route)


app.listen(process.env.PORT,()=>{
    console.log(`server is rening port ${process.env.PORT} `)
})

conectDb()