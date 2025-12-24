'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('enquiries', {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            name: {
                type: Sequelize.STRING(100),
                allowNull: false,
                comment: "Enquirer's full name",
            },
            phone_number: {
                type: Sequelize.STRING(20),
                allowNull: false,
                comment: "Enquirer's phone number",
            },
            status: {
                type: Sequelize.ENUM('pending', 'contacted', 'converted', 'rejected'),
                allowNull: false,
                defaultValue: 'pending',
                comment: "Status of the enquiry",
            },
            notes: {
                type: Sequelize.TEXT,
                allowNull: true,
                comment: "Admin notes about the enquiry",
            },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.fn('NOW'),
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.fn('NOW'),
            },
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('enquiries');
        await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_enquiries_status";');
    },
};
