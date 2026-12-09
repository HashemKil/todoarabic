'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('tasks', 'userId' , { // tasks already exist so just add the columns do it
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { //the foreign key and connecting them
        model: 'users',
        key: 'id'
      },
      onDelete: 'CASCADE' //if users deleted, so does the task.
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('tasks', 'userId');
  }
};
