'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('tasks',
      [
        {
          title: 'Finish project setup',
          description: 'Create repo and setup the backend',
          priority: 'high',
          dueDate: '2026-11-24',
          status: 'in_progress',
        },
        {
          title: 'Build task APIs',
          description: 'Implement CRUD endpoints',
          priority: 'medium',
          dueDate: '2026-11-25',
          status: 'todo'
        },
        {
          title: 'Create React UI',
          description: 'Build the task list and form',
          priority: 'medium',
          dueDate: '2026-11-26',
          status: 'todo'
        },
        {
          title: 'Test and fix issues',
          description: 'Test all features and fix bugs',
          priority: 'high',
          dueDate: '2026-11-27',
          status: 'completed'
        }
      ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('tasks', null, {});
  }
};
