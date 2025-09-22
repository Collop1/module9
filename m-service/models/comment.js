const mongoose = require("mongoose"); 
const Schema = mongoose.Schema; 

const commentSchema = new Schema({ 
  comment_id: { type: Number, trim: true, required: true, unique: true },
  user_id: { type: Number, trim: true, required: true, unique: true },
  post_id: { type: Number, trim: true, required: true },
  comment_text: { type: String, required: true }, 
  post_date: { type: Date, default: Date.now, required: true }
});

module.exports = mongoose.model("comment", commentSchema);