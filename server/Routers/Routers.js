import express from 'express'
import { creatUser ,AllUsers,
         UpdateUser,deletUser
} from '../Condrolers/Condrolers.js'

const Route = express.Router()

Route.post('/creatUser',creatUser)
Route.get('/AllUsers',AllUsers)
Route.put('/UpdateUser',UpdateUser)
Route.delete('/deletUser',deletUser)




export default Route