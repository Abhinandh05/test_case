import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Enquiry = sequelize.define(
    "Enquiry",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Name is required"
                },
                len: {
                    args: [2, 100],
                    msg: "Name must be between 2 and 100 characters"
                }
            },
            comment: "Enquirer's full name",
        },
        phoneNumber: {
            type: DataTypes.STRING(20),
            allowNull: false,
            validate: {
                notEmpty: {
                    msg: "Phone number is required"
                },
                is: {
                    args: /^[6-9]\d{9}$/,
                    msg: "Please enter a valid 10-digit Indian phone number"
                }
            },
            comment: "Enquirer's phone number",
        },
        status: {
            type: DataTypes.ENUM("pending", "contacted", "converted", "rejected"),
            allowNull: false,
            defaultValue: "pending",
            comment: "Status of the enquiry",
        },
        notes: {
            type: DataTypes.TEXT,
            allowNull: true,
            comment: "Admin notes about the enquiry",
        },
    },
    {
        tableName: "enquiries",
        timestamps: true,
        underscored: true,
    }
);

export default Enquiry;
