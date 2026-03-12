const mongoose = require('mongoose');

//admission process
const admissionProcessSchema = new mongoose.Schema({
    steps:[String],
    updatedAt:{
        type:Date,
        default: Date.now,
    }
});

//inquiry form
const InquirySchema = new mongoose.Schema(
    {
    fullName:{type:String , required:true},
    email:String,
    phone:{type:Number, required:true},
    courseInterested:{type:String , required:true},
    message:String,
    createdAt: {
    type: Date,
    default: Date.now,
  }
   },
   {timestamps:true}

);





//module.exports = mongoose.model("Admission",AdmissionSchema);
 const Inquiry = mongoose.model("Inquiry",InquirySchema);
 const AdmissionProcess = mongoose.model("AdmissionProcess",admissionProcessSchema);

module.exports = { Inquiry, AdmissionProcess };
