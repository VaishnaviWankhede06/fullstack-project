const mongoose = require("mongoose");

const galleryImageSchema = new mongoose.Schema({
    url: {type:String , required: true},
    caption:String,
    category:{type:String, default:"general"}
},
   { timestamps:true}
);

module.exports = mongoose.model("Gallery",galleryImageSchema);
