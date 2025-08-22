const userModal = require('../modals/userModal')
const path = require('path')
const fs = require('fs')

const userDefault = function(req,res) {
    res.render('User Default Controller...')
}

const userHome =function (req,res){
    res.render('User Home Controller...')
}

module.exports = {userDefault,userHome}