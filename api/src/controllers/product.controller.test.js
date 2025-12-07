import { jest } from "@jest/globals";
import { createProduct } from "./product.controller.js";

// mock mutável
const mockUser = { findByPk: jest.fn() };
const mockProduct = { create: jest.fn() };

jest.unstable_mockModule("../models/index.js", () => ({
    User: mockUser,
    Product: mockProduct
}));

const { User, Product } = await import("../models/index.js");

function mockResponse() {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
}

describe("createProduct - versão simples", () => {
    beforeEach(() => jest.clearAllMocks());

    test("retorna 400 se faltar título", async () => {
        const req = { body: { userId: 1 } };
        const res = mockResponse();

        await createProduct(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(400);
    });

    test("retorna 404 se o usuário não existir", async () => {
        User.findByPk.mockResolvedValue(null);

        const req = { body: { title: "Produto", userId: 1, price: 10 } };
        const res = mockResponse();

        await createProduct(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(404);
    });

    test("retorna 201 e cria o produto", async () => {
        User.findByPk.mockResolvedValue({ id: 1 });

        Product.create.mockResolvedValue({
            id: 10,
            title: "Produto",
            price: 10
        });

        const req = { body: { title: "Produto", userId: 1, price: 10 } };
        const res = mockResponse();

        await createProduct(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({
            id: 10,
            title: "Produto",
            price: 10
        });
    });
});
