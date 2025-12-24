'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('lectures', 'section', {
            type: Sequelize.STRING(255),
            allowNull: true,
            defaultValue: 'General' // Default section if none provided
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeColumn('lectures', 'section');
    }
};
