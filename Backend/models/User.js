const mongoose = require("mongoose");


const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, 
  },
  userName:{
    type: String,
    required : true
  },
  password: {
    type: String,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
  projects: [],
  tokenVersion: { 
    type: Number, 
    default: 0 
  },
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
