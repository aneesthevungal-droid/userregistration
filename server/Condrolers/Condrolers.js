import userModel from "../Models/Users.js";

export const creatUser = async (req,res)=>{
    const {username,mobilnumber} = req.body
    console.log(username,mobilnumber)
    if(!username || ! mobilnumber){
        return res.status(400).json({message:"User Name And Mobile Number Is Requierd"})
    }

    try {
        const Response = await userModel.create(req.body)
        res.status(200).json({message:"User Registerd Succsees Fully"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const AllUsers = async (req,res)=>{
    try {
        const Respons = await userModel.find()
        res.status(200).json(Respons)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const UpdateUser = async (req,res)=>{
    try {
        const {id}= req.query
        console.log(id)
        const {username, mobilnumber} = req.body
        if(!username || ! mobilnumber){
           return res.status(400).json({message:"User Name And Mobail Number Is Requierd"})

        }
        const Respons = await userModel.findByIdAndUpdate(id,req.body,{new:true})
        if(Respons){
            res.status(200).json({message:"User Updated Success Fully"})

        }
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const deletUser = async (req,res)=>{
    try {
        const {id}= req.query
        const Respons = await userModel.findByIdAndDelete(id)
        if(Respons){
            res.status(200).json({message:"User Deleted Succsses Fully"})
        }
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}