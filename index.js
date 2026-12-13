
const express = require("express")

const mongoose = require('mongoose')
const userRouter= require("./route/userRouter")      
const productRouter= require("./route/productRouter")

const compass_string = "mongodb://localhost:27017/Cohort8_db"
const atlas_string = "mongodb+srv://uzomaelu13_db_user:dreamchase@cluster0.7cyxmk7.mongodb.net/introbackendDB"

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
     .catch(err => console.error("connection Error: ", err));                                 

const app = express()
const port = 5555
                                    
app.use(express.json())

app.get('/', (req,res)=> {
    res.send("server is active")        
})

app.get('/test', (req,res)=> {
    
   console.log("TEST ROUTE REACHED")
    res.send("Test route working")        
})

app.use("/users", userRouter)
app.use('/products', productRouter)

console.log("INDEX FILE LOADED")
app.listen(port, ()=> {
    console.log(`Server running on port: ${port}`)
})




// const mongoose =  require('mongoose') 
// const mongodb_comp = "mongodb://localhost:/27017/cohort_db"

// mongoose.connect(mongodb_comp)
//                 .then(()=> console.log("Connected successfully"))
//                     .catch(err=> console.error("Connection Error: ", err));