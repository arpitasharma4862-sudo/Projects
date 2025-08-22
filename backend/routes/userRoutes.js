
const express = require('express')

const router = express.Router()

//localhost:8000/user/
// router.get('/',(req,res)=>{
//     res.send("User Default Page")
// })

//localhost:8000/user/home
// router.get('/home',(req,res)=>{
//     res.send("User Home Page")
// })

const {userDefault,userHome} =require('../controllers/userController')
router.get('/',userDefault)
router.get('/Home',userHome)




module.exports = router                            