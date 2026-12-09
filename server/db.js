import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const conectDb = ()=>{
    mongoose.connect(process.env.DBCONECTION).then(()=>{
        console.log("conected to Db")
    })
}

export default conectDb