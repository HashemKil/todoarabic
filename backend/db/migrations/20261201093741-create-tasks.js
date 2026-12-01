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
          type:Sequelize.INTEGER
        },
        title:{
          type: Sequelize.STRING,
          allowNull : false
        },
        description: {
          type: Sequelize.STRING,
          allowNull:false
        },
        priority: {
            type: Sequelize.ENUM("high", "medium", "low"), //can only hold these values
            allowNull: false
        },
        dueDate: {
            type: Sequelize.DATEONLY, //notime
            allowNull: false
       },
        status: {
            type: Sequelize.ENUM("todo", "in_progress", "completed"),
            allowNull:false
        },
        createdAt:{ 
          type : Sequelize.DATE ,
          allowNull: false
        },
        updatedAt: {
          type : Sequelize.DATE, 
          allowNull: false
        }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('tasks')
  }
};
