const { Sequelize } = require("sequelize")

module.exports = {
    async up(queryInterface, sequelizer){
        await queryInterface.createTable("tasks",
        {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey :true,
                allowNull: false
            },
            
        })
    }
}