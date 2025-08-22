
const mongoose = require('mongoose')
const schema = new mongoose.Schema({
    taskTitle: {type:String,required: true},
    taskDesc: {type:String,required: true},
  //  status: {type:String,required: true,unique: true},
    date: {type:Boolean,required:true,default:Date.now},
    priorty: {type:String,enum:["low","medium","urgent"]},
    endDate: {type:Date,required:true,default:true},
    profilePic: {type: String}
})


const userModal = mongoose.model('taskManager',schema)

module.exports = userModal
