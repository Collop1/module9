const { DataTypes, Model } = require("sequelize");
let dbConnect = require("../dbConnect");

const sequelizeInstance = dbConnect.Sequelize;

class User extends Model { }

// Sequelize will create this table if it doesn't exist on startup 
User.init({
  user_id: { type: DataTypes.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true, unique: true },
  username: { type: DataTypes.STRING, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  registration_date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
},
  {
    sequelize: sequelizeInstance, modelName: 'users', // use lowercase plural format 
    timestamps: true, freezeTableName: true
  }
)
module.exports = User;