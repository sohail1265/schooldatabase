var mongoose = require('mongoose');
var Schema = mongoose.Schema;


var model = new Schema({
    name: {
        type: Schema.Types.String,
        ref: "Students"
    },
    class: {
        type: Schema.Types.String,
            required: true,
            default: "BSSE"
    },
    toltalmarks: {
        type: Schema.Types.String,
        default: "80",
        ref: "Students"
    },
    student: {
        type: Schema.Types.ObjectId,

        ref: "Students"
    },
})
module.exports = mongoose.model('Marks', model);