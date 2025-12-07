import { jest } from "@jest/globals";
import { initUserModel } from "./user.model.js";
import { DataTypes } from "sequelize";

describe("initUserModel - teste simples", () => {
    test("define o modelo User corretamente", () => {
        const defineMock = jest.fn().mockReturnValue("UserModel");

        const sequelizeMock = {
            define: defineMock
        };

        const result = initUserModel(sequelizeMock);

        expect(defineMock).toHaveBeenCalledWith(
            "User",
            {
                id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
                name: { type: DataTypes.STRING(120), allowNull: false },
                email: {
                    type: DataTypes.STRING(180),
                    allowNull: false,
                    unique: true,
                    validate: { isEmail: true },
                },
                passwordHash: {
                    type: DataTypes.STRING(255),
                    allowNull: false,
                    field: "password_hash",
                },
                userType: {
                    type: DataTypes.ENUM("consumer", "location"),
                    allowNull: false,
                    defaultValue: "consumer",
                    field: "user_type",
                },
                title: { type: DataTypes.STRING(140), allowNull: true },
                description: { type: DataTypes.TEXT, allowNull: true },
                rating: { type: DataTypes.DECIMAL(2, 1), allowNull: true },
                image: {
                    type: DataTypes.TEXT,
                    allowNull: true,
                    field: "image",
                },
            },
            {
                tableName: "users",
                underscored: true,
            }
        );

        expect(result).toBe("UserModel");
    });
});
