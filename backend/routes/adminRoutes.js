const express = require('express')
const   router =express.Router()

const { adminDefault,adminHome, addUser, showUser, editUser, deleteUser} = require('../controllers/adminControllers')

//localhost:8000/admin
// router.get('/',(req,res)=>{
//     res.send("Admin default Page....")
// })

// //localhost:8000/admin/home
// router.get('/home',(req,res)=>{
//     res.send("Admin Home Page....")
// })

// const {adminDefault,adminHome} =require('../controllers/adminControllers')
router.get('/',adminDefault)
router.get('/Home',adminHome)


router.get('/addUser',addUser)


//http:localhost:8000/admin/addUser
router.post('/addUser',addUser)


router.get('/showUser',showUser)


// for Edit user data
router.get('/editUser/:uid',editUser)
router.patch('/editUser/:uid',editUser)

router.delete('/deleteUser/:uid',deleteUser)



module.exports = router