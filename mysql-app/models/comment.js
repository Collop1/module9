const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");

const sequelizeInstance = dbConnect.Sequelize;

class Comment extends Model { }

Comment.init({
  comment_id: { type: DataTypes.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true, unique: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  post_id: { type: DataTypes.INTEGER, allowNull: false },
  comment_text: { type: DataTypes.TEXT, allowNull: false },
  post_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
},
  {
    sequelize: sequelizeInstance, modelName: 'comments',
    timestamps: true, freezeTableName: true
  }
)
module.exports = Comment;