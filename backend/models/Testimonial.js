const mongoose = require('mongoose');


const testimonialSchema = new mongoose.Schema({
      name:String,
      quote:String,
      photo:String
})

module.exports = mongoose.model("Testimonial",testimonialSchema);