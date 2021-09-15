var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var model = new Schema({
    firstname:String,
    lastname:String,
    dob:String,
    email:String,
    password:String,



});
module.exports = mongoose.model('user', model);