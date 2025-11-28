# Sales Microservice - Atividade Prática 01

Projeto mínimo funcional do microsserviço de Vendas (Sales) usando Node.js, Express e Prisma (SQLite).

### Como usar (local)
1. Instale dependências:
   ```bash
   npm install
   ```
2. Gere o cliente Prisma e inicialize o banco SQLite:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
   (ou apenas `npx prisma db push` para subir o schema sem migrations)
3. Inicie o servidor:
   ```bash
   npm start
   ```
   O servidor rodará na porta `4000`.

### Endpoints
- Events
  - POST /events
  - GET /events
  - GET /events/:id
  - PUT /events/:id
  - DELETE /events/:id
- Sales
  - POST /sales
  - GET /sales
  - GET /sales/:id
  - PUT /sales/:id
  - DELETE /sales/:id

### Nota
- Banco usado: SQLite (arquivo `dev.db`)
- Porta: 4000
- Arquivo com requisições de exemplo: `requests.rest`
