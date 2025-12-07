import { jest } from "@jest/globals";
import { initProductModel } from "./product.model.js";
import { DataTypes } from "sequelize";

describe("initProductModel - testes simples", () => {
    test("deve definir o modelo Product corretamente", () => {
        const defineMock = jest.fn().mockReturnValue("ProductModel");

        const sequelizeMock = {
            define: defineMock
        };

        const result = initProductModel(sequelizeMock);

        expect(defineMock).toHaveBeenCalledWith(
            "Product",
            {
                id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
                title: { type: DataTypes.STRING(140), allowNull: false },
                description: { type: DataTypes.TEXT, allowNull: true },
                price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
                image: { type: DataTypes.TEXT("long"), allowNull: true, field: "image" },
                userId: { type: DataTypes.INTEGER, allowNull: false, field: "user_id" },
            },
            { tableName: "products", underscored: true }
        );

        expect(result).toBe("ProductModel");
    });
});
