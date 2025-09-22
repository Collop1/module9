const mongoose = require("mongoose"); 
const Schema = mongoose.Schema; 

const userSchema = new Schema({ 
  user_id: { type: Number, trim: true, required: true, unique: true },
  username: { type: String, trim: true, required: true }, 
  email: { type: String, trim: true, required: true, unique: true }, 
  password: { type: String }, 
  registration_date: { type: Date, default: Date.now, required: true }, 
}); 

module.exports = mongoose.model("user", userSchema);