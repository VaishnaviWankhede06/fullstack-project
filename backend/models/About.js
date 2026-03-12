const mongoose = require('mongoose')

const aboutSchema = new mongoose.Schema({
    name:String,
    location:String,
    description: String,
    services:[String],
    image:String,
    mission:String,
    image1:String,
    vision: [String],
    image2:String
},
{ timestamps: true });

module.exports = mongoose.model("About", aboutSchema);