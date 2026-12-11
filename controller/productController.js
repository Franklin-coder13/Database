


//import userModel.js
const userModel =      require("../model/userModel")
const productModel=    require('../model/productModel')



//Writing the crud operation

/**
 * 
 * create: upload
 * get all:
 * get one
 * update : update product (availability)
 *  Delete
 */
const uploadProduct= async(req,res)=> {
try {

    const getUserId = await userModel.findById(req.params.userId)
    const {name, description, price, category, stock, quantity} = req.body
      if(!getUserId) {
        res.status(403).json({
           message: "User not found "
        })
    }
    const product=    await productModel.create({name, description, price, category, stock, quantity})

    
                        getUserId.products.push(product._id)
                       await getUserId.save()

   return res.status(201).json({
        message: "Product uploaded successfully",
        product
    })

} catch(error) {
   return res.status(500).json({
        message: error.message
    })
}
}

//fetch all products
const getAllProducts = async (req,res) => {
    try {
        const allProducts = await productModel.find()
        return res.status(200). json({
            message: "All product fetched successfully",
            data: allProducts 
        })
    } catch(error) {
         res.status(500).json({
         message: error.message  
    })
   }  
}

module.exports= {uploadProduct, getAllProducts}
