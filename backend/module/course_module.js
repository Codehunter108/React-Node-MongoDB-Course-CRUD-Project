const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    course_name:{type:String,},
    instructor:{type:String},
    category:{type:String},
    duration:{type:Number},
    level:{type:String},
    thumbnail:{type:String}
})
module.exports=mongoose.model('Course',courseSchema)