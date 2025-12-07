import { jest } from '@jest/globals';
import { login } from './auth.controller.js';

// mock mutável
const mockUser = {
    findOne: jest.fn()
};

jest.unstable_mockModule('../models/index.js', () => ({
    User: mockUser
}));

const { User } = await import('../models/index.js');

function mockResponse() {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
}

describe('login controller - versão simples', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('retorna 400 quando faltar email ou senha', async () => {
        const req = { body: {} };
        const res = mockResponse();

        await login(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(400);
    });

    test('retorna 404 quando usuário não existe', async () => {
        User.findOne.mockResolvedValue(null);

        const req = { body: { email: 'a@a.com', password: '123' } };
        const res = mockResponse();

        await login(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(404);
    });

    test('retorna 401 quando senha está errada', async () => {
        const correctHash = "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4"; // sha256("1234")

        User.findOne.mockResolvedValue({
            id: 1,
            email: 'a@a.com',
            name: 'João',
            userType: 'default',
            passwordHash: correctHash
        });

        const req = { body: { email: 'a@a.com', password: 'errado' } };
        const res = mockResponse();

        await login(req, res, () => {});

        expect(res.status).toHaveBeenCalledWith(401);
    });

});
