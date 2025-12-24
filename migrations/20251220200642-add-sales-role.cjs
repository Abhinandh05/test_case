'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        // Add 'sales' to the enum_users_role type
        // Note: This only works on PostgreSQL. 
        // If using another DB, the implementation might differ.
        return queryInterface.sequelize.query(
            "ALTER TYPE \"enum_users_role\" ADD VALUE 'sales';"
        ).catch(err => {
            // If the value already exists, ignore the error
            if (err.message.includes('already exists')) {
                return;
            }
            throw err;
        });
    },

    async down(queryInterface, Sequelize) {
        // Note: PostgreSQL does not support removing values from an ENUM type easily.
        // Usually, this would involve creating a new type, swapping, and dropping the old one.
        // For simplicity, we often leave it.
        console.warn('Removing values from an ENUM is not supported in PostgreSQL via simple query.');
    }
};
