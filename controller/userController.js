const userModel = require("../model/userModel.js")

/**
 * CRUD
 * CREATE USER (POST)
 * READ USER (GET) : GENERAL GET , SINGLE GET
 * UPDATE USER
 * DELETE USER
 */

//CREATE USER

const createUSER = async (req,res) => {
    console.log("CREATE USER CONTROLLER REACHED");
    try {
        const {name, email, password} =  req.body
        const user = await userModel.create({
           name, email, password 
        })
        res.status(201).json({
            message: "User created Successfully",
            data: user
        }) 

    } catch(error) {
        console.error(error);
        res.status(500).json({
         message: error.message   
        })
    }
}

//GENERAL GET

const getAllUsers = async (req,res) => {
    try {
        const AllUsers = await userModel.find()
        return res.status(200). json({
            message: "All users fetched successfully",
            data:  AllUsers
        })
    } catch(error) {
         res.status(500).json({
         message: error.message  
    })
   }  
}


//getSingleUser 

const getSingleUser = async (req,res) => {
    try {
        const {id} = req.params
        const getSingleUser= await userModel.findById(id)
        if(!getSingleUser) {
    return  res.status(404). json({ 
            message: "user not found"                           
            }

            )
        }
        return res.status(200). json({ 
            message: " user fetched successfully",
            data:  getSingleUser
        })
    } catch(error) {
         res.status(500).json({
         message: error.message  
    })
   }  
}



//UPDATE USER : 

 const updateUser= async (req,res)=> {
    try {
        const {userId} = req.params
        const {name, email, password} = req.body
        const update = await userModel.findByIdAndUpdate(userId, {
            name,email, password
        }, {new:true})
        return res.status(200).json({
                message: " User updated successfully ",
                data: update
            
        }) 

    } catch(error) {
         res.status(500).json({
         message: error.message  
    })
    }
}

 //Delete user
 
  const deleteUser= async (req,res)=> {
    try {
        const {id} = req.params
        const deletedUser = await userModel.findByIdAndDelete(id)
        return res.status(200).json({
                message: " User deleted successfully ",
                data: deletedUser
            
        })

    } catch(error) {
         res.status(500).json({
         message: error.message  
    })
    }
}


module.exports= { createUSER, deleteUser, getSingleUser, getAllUsers, updateUser}