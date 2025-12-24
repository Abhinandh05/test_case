import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

const Placement = sequelize.define(
    "Placement",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        student_name: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        designation: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        lpa: {
            type: DataTypes.STRING(50),
            allowNull: false,
        },
        student_image: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        video_url: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
    },
    {
        tableName: "placements",
        timestamps: true,
        underscored: true,
    }
);

export default Placement;
