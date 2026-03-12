const mongoose = require('mongoose');

const featureSchema = new mongoose.Schema({
    image:String,
    title: String,
    description: String,
})

module.exports = mongoose.model("Feature",featureSchema);