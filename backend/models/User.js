const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    phone:String,
    password:{type:String, required:true},
    role:{
        type:String,
        enum:['admin', 'student'],
        default:'student'
    },
    
    //for download student course upload by admin 
    course: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'Course'
}
});

//midleware
userSchema.pre ('save', async function(next) {
    if(!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});



module.exports = mongoose.model("User",userSchema);

