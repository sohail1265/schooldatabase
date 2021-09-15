var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var SomeModelSchema = new Schema({
    rollno: {
        type: String,
        required: true,
        default: "Test"
    },
    name: String,
    fathername: String,
    class: String,
    group: String,
    teachername: String,
    address: String,

});
module.exports = mongoose.model('Students', SomeModelSchema);