'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('tasks', 
      {
        id: {
          allowNull : false,
          autoIncrement : true,
          primaryKey : true,
          type:Sequelizer.INTEGER
        },
        title:{
          type: DataTypes.STRING,
          allowNull : false
        }
        description: {
          type: DataTypes.STRING,
          allowNull:false
        },
        priority: {
            type: DataTypes.ENUM("high", "medium", "low"), //can only hold these values
            allowNull: false
        },
        dueDate: {
            type: DataTypes.DATEONLY, //notime
            allowNull: false
       },
        status: {
            type: DataTypes.ENUM("todo", "in_progress", "completed"),
            allowNull:false
        },
        createdAt:{ 
          type : DataTypes.DATE 
        },
        updatedAt: {
          type : DataTypes.DATE 
        }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('tasks')
  }
};
