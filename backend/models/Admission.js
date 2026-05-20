// const mongoose = require('mongoose');

// const admissionSchema = new mongoose.Schema({
//   fullName: String,
//   guardianName: String,
//   contactNumber: String,
//   email: String,
//   address: String,
//   course: String,
//   admissionDate: { type: Date, default: Date.now },
//   paymentMode: String,
//   feeAmount: Number,
//   feeStatus: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' },
//   documentsSubmitted: [String],
//   remarks: String,
   
// }, { timestamps: true });

// module.exports = mongoose.model('Admission', admissionSchema);



// const mongoose = require('mongoose');

// const admissionSchema = new mongoose.Schema({
//   fullName: String,
//   guardianName: String,
//   contactNumber: String,
//   email: String,
//   address: String,
//   course: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Course',
//     required: true
//   },
//   admissionDate: { type: Date, default: Date.now },
//   paymentMode: String,
//   feeAmount: Number,
//   feeStatus: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' },
//   documentsSubmitted: [String],
//   remarks: String,
// }, { timestamps: true });

// module.exports = mongoose.model('Admission', admissionSchema);

const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
  fullName: String,
  guardianName: String,
  contactNumber: String,
  email: String,
  address: String,
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course'
  },
  paymentMode: String,
  feeAmount: Number,
  feeStatus: { type: String, enum: ['Paid', 'Pending'], default: 'Pending' },
  amountPaid: { type: Number, default: 0 },
  dueDate: Date,
  documentsSubmitted: [String],
  remarks: String,
  admissionDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admission', admissionSchema);

// const admissionSchema = new mongoose.Schema({
//   fullName: String,
//   contactNumber: String,
//   email: String,

//   course: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Course'
//   },

//   totalFee: { type: Number, required: true },

//   admissionDate: { type: Date, default: Date.now }
// }, { timestamps: true });


// const paymentSchema = new mongoose.Schema({
//   student: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Admission',
//     required: true
//   },

//   amountPaid: {
//     type: Number,
//     required: true
//   },

//   paymentMode: {
//     type: String,
//     enum: ['Cash', 'UPI', 'Card', 'Net Banking']
//   },

//   transactionId: String,

//   receiptNumber: String,

//   date: {
//     type: Date,
//     default: Date.now
//   }
// }, { timestamps: true });