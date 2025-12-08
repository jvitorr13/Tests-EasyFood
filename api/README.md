# 📘 Guia Completo de Configuração

## 📦 Instalar Dependências
```bash
npm install
```

## ⚙️ Variáveis de Ambiente (.env)
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=appdb
DB_USER=postgres
DB_PASS=postgres
NODE_ENV=development
```

## 🐳 Subir Containers
```bash
docker compose up -d --build
```

## 🗄️ Banco de Dados
```bash
npm run db:create
npm run db:migrate
```

# 🧪 Testes com Jest

## 📥 Instalação
```bash
npm install --save-dev jest
```

## ⚙️ ES Modules ("type": "module")
```json
"scripts": {
  "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"
}
```

## 🧷 jest.config.js (Opcional)
```javascript
export default {
  testEnvironment: "node",
};
```

## ▶️ Rodar Testes
```bash
npm test
```

Ou:
```bash
npx jest
```

## 📊 Cobertura (Coverage)
```bash
npm test -- --coverage
```

Ou:
```bash
npx jest --coverage
```

Após isso, será criada a pasta **coverage/** com os relatórios.
