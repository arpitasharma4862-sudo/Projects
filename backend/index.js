const express = require('express')
const cors = require('cors')
const formidable = require('express-formidable')
const db = require('./dbConn')
const adminModal = require('./modals/adminModal')


const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

const {verifyToken,SECRET_KEY} = require('./middlewares/auth')


const app = express()
const HOST ='localhost'
const PORT =process.env.port ||8000
app.use(cors())

app.use(formidable())
app.set("view engine", "ejs")

app.use(express.static('./public'))


// app.use(session({
//     secret: 'mySecretKey',
//     resave: false,
//     saveUninitialized: false,
//     cookie: {maxAge:1000*60*60,secure:false}

// }))

// console.log(app);
const userRoutes = require('./routes/userRoutes')
// app.use('/user',IsUserValid,hasRole('user'),userRoutes)


const adminRoutes = require('./routes/adminRoutes')
// app.use('/admin',IsUserValid,hasRole('admin'),adminRoutes)
app.use('/admin',verifyToken,adminRoutes)



app.get('/login',(req,res)=>{
    res.render('login',{msg:null})
})


app.post('/login',async (req,res)=>{
    console.log(req.fields);
    
    const user = await adminModal.findOne({emailId:req.fields.mailId})
    console.log(user);
    
    if(user){
        if (user && (user.password === req.fields.pwd)){

           const token = jwt.sign(
            {id:user._id, email:user.emailId},
            SECRET_KEY,
            {expiresIn: "1h"}
           );

        res.json({success: true,message:"",user,token})
    }
    }
    else {
        res.json({success: false,message:'Invalid User Id'})
    }
    
})


app.get('/logout',(req,res)=>{
    res.session.destroy((err)=>{
        res.redirect('/login')
    })
})

app.get('/',(req,res) =>{

  //  res.send("My First Express App")
      let name ='sachin'
      let age = 45
      let msg ='<h1 align="center">Hello World Page</h1>'
      res.render('defaultPage',{name,age,msg})
})

// localhost:8000/home
app.get('/home',(req,res) =>{
    res.send("Welcome to Home Page")
})

//localhost:8000/about
app.get('/about',(req,res) =>{
    res.send("What would you like to know about us ?")
})

// localhost:8000/formdata/post
app.post('/formData',(req,res)=>{
    res.send("Form Data Submited....")
})



app.listen(PORT,HOST,(err) => {
    if(err)
        console.log(err);
    else
        console.log(`sever Runnning at http://${HOST}:${PORT}`);
})