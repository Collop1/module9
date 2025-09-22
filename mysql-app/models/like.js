const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");

const sequelizeInstance = dbConnect.Sequelize;

class Like extends Model { }

Like.init({
  like_id: { type: DataTypes.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true, unique: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  post_id: { type: DataTypes.INTEGER, allowNull: false },
  like_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
},
  {
    sequelize: sequelizeInstance, modelName: 'likes',
    timestamps: true, freezeTableName: true
  }
)
module.exports = Like;