const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");

const sequelizeInstance = dbConnect.Sequelize;

class Post extends Model { }

Post.init({
  post_id: { type: DataTypes.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true, unique: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  post_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  update_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  category_id: { type: DataTypes.INTEGER }
},
  {
    sequelize: sequelizeInstance, modelName: 'posts',
    timestamps: true, freezeTableName: true
  }
)
module.exports = Post;