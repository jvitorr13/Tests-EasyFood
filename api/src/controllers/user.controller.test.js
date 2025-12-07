import { jest } from "@jest/globals";
import { createUser } from "./user.controller.js";

const mockUser = {
    findOne: jest.fn(),
    create: jest.fn(),
};

jest.unstable_mockModule("../models/index.js", () => ({
    User: mockUser,
}));

const { User } = await import("../models/index.js");

function mockResponse() {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
}

describe("createUser - testes simples", () => {

    beforeEach(() => jest.clearAllMocks());

    test("retorna 400 se faltar nome, email ou senha", async () => {
        const req = { body: { name: "", email: "", password: "" } };
        const res = mockResponse();

        await createUser(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalled();
    });

    test("retorna 409 se o email já existir", async () => {
        User.findOne.mockResolvedValue({ id: 1 });

        const req = {
            body: {
                name: "João",
                email: "teste@test.com",
                password: "123",
            },
        };
        const res = mockResponse();

        await createUser(req, res, () => {});

        expect(User.findOne).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(409);
    });

    test("retorna 201 e cria o usuário", async () => {
        User.findOne.mockResolvedValue(null);

        User.create.mockResolvedValue({
            id: 3,
            name: "João",
            email: "teste@test.com",
            userType: "consumer",
        });

        const req = {
            body: {
                name: "João",
                email: "teste@test.com",
                password: "123",
            }
        };
        const res = mockResponse();

        await createUser(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith({
            id: 3,
            name: "João",
            email: "teste@test.com",
            userType: "consumer",
        });
    });
});
