```bash
npm install
```

## Configure as variáveis de ambiente
Crie um arquivo .env na raiz:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=appdb
DB_USER=postgres
DB_PASS=postgres
NODE_ENV=development
```

```bash
docker compose up -d --build
```


```bash
npm run db:create

npm run db:migrate
```

🧪 Testes Automatizados com Jest
📥 Instalação do Jest
npm install --save-dev jest


Caso o projeto esteja usando ES Modules ("type": "module" no package.json), use o seguinte script no package.json:

"scripts": {
  "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js"
}

🧷 Configuração do Jest (Opcional, mas Recomendado)

Crie o arquivo jest.config.js na raiz do projeto:

export default {
  testEnvironment: "node",
};

▶️ Rodar os Testes
npm test


Ou:
```bash

npx jest
```
📊 Cobertura de Testes (Coverage)
📌 Gerar Relatório de Cobertura
npm test -- --coverage


Ou:
```bash

npx jest --coverage

```
Após a execução, será criada a pasta coverage/ contendo os relatórios.