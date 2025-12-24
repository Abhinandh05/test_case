'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('placements', {
            id: {
                type: Sequelize.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            student_name: {
                type: Sequelize.STRING(255),
                allowNull: false,
            },
            designation: {
                type: Sequelize.STRING(255),
                allowNull: false,
            },
            lpa: {
                type: Sequelize.STRING(50),
                allowNull: false,
            },
            student_image: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            video_url: {
                type: Sequelize.STRING,
                allowNull: true,
            },
            is_active: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: true,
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
        await queryInterface.dropTable('placements');
    },
};
