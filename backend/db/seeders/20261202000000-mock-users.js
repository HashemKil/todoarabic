'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const forCurrent = new Date();
    const hashedPassword = await bcrypt.hash('123456', 10);
    await queryInterface.bulkInsert('users',
      [
        {
          id:1,
          name:'Hashem',
          email: 'hashem@test.com',
          password: hashedPassword,
          createdAt: forCurrent,
          updatedAt: forCurrent
        }
      ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  }
};
