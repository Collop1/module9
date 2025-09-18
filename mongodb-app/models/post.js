const mongoose = require("mongoose"); 
const Schema = mongoose.Schema; 

const postSchema = new Schema({ 
  post_id: { type: Number, trim: true, required: true, unique: true },
  user_id: { type: Number, trim: true, required: true, unique: true }, 
  title: { type: String, trim: true, required: true}, 
  content: { type: String, required: true }, 
  post_date: { type: Date, default: Date.now, required: true }, 
  update_date: { type: Date, default: Date.now, required: true },
  category_id: { type: Number }
}); 

module.exports = mongoose.model("post", postSchema);