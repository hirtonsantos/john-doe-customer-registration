# Customer Registration — John Doe

Aplicacao full stack para cadastro de clientes com formulario web, API REST, PostgreSQL e logs estruturados via MongoDB.

## Stack

- **Frontend:** React 18 + TypeScript + Vite + React Router + React Hook Form
- **Backend:** Express + TypeScript + Prisma
- **Banco de dados:** PostgreSQL (dados) + MongoDB (logs)
- **Validacao:** Zod (schemas compartilhados front/back)
- **Testes:** Vitest + Testing Library
- **Lint/Format:** ESLint + Prettier
- **Infra:** Docker + docker-compose + Nginx
- **CI:** GitHub Actions

## Estrutura do projeto

```
packages/
  shared/    # Tipos e validacoes compartilhadas (Zod schemas)
  api/       # API REST (Express + Prisma + MongoDB logs)
  web/       # Frontend (React + Vite + React Router)
```

## Requisitos

- Node.js >= 18
- pnpm >= 8
- Docker e Docker Compose

## Setup local (desenvolvimento)

```bash
# Instalar dependencias
pnpm install

# Subir PostgreSQL + MongoDB
docker compose up db mongo -d

# Copiar variaveis de ambiente
cp packages/api/.env.example packages/api/.env

# Gerar Prisma client
pnpm db:generate

# Rodar migrations
pnpm db:migrate

# Iniciar em modo dev (API + Web em paralelo)
pnpm dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3001
- Health check: http://localhost:3001/health

## Rodar com Docker (producao)

```bash
docker compose up --build
```

- Aplicacao: http://localhost:8080
- API: http://localhost:3001

## Testes

```bash
# Todos os testes
pnpm test

# Por pacote
pnpm test:api
pnpm test:web

# Lint
pnpm lint
```

## Funcionalidades

### Frontend
- Formulario de cadastro com validacao em tempo real
- Mascara de CPF automatica (000.000.000-00)
- Pagina de listagem de clientes cadastrados
- Navegacao via React Router (SPA)
- Skeleton loading durante carregamento
- Feedback visual de sucesso/erro
- Badges coloridas para cor preferida
- Layout responsivo (mobile-first)

### Backend
- API REST com validacao via Zod
- Validacao de CPF (formato + digitos verificadores)
- Unicidade de CPF garantida no banco
- Logs estruturados com trace ID persistidos no MongoDB
- CPF mascarado nos logs (LGPD)
- Endpoint de consulta de logs (`GET /api/logs`)
- Health check endpoint

## Decisoes tecnicas

- **Monorepo com pnpm workspaces**: compartilhamento de tipos e validacoes entre front e back, sem duplicacao.
- **Zod schemas no `shared`**: single source of truth para validacao em ambos os lados.
- **Cores do arco-iris como constante exportada**: flexivel para mudancas futuras sem necessidade de migration.
- **CPF com constraint UNIQUE**: garante cadastro unico por cliente a nivel de banco.
- **MongoDB para logs**: separacao de concerns — dados transacionais no PostgreSQL, logs no MongoDB (write-heavy, schema flexivel).
- **Logs com trace ID**: rastreabilidade de requests end-to-end.
- **Multi-stage Docker builds**: imagens otimizadas para producao.
- **Nginx como reverse proxy**: serve o SPA e faz proxy para a API.

## API Endpoints

| Metodo | Rota             | Descricao            |
|--------|------------------|----------------------|
| GET    | /health          | Health check         |
| POST   | /api/customers   | Cadastrar cliente    |
| GET    | /api/customers   | Listar clientes      |
| GET    | /api/logs        | Consultar logs       |

### POST /api/customers

```json
{
  "fullName": "Maria da Silva",
  "cpf": "529.982.247-25",
  "email": "maria@email.com",
  "favoriteColor": "Azul",
  "notes": "Observacao opcional"
}
```

**Resposta (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "fullName": "Maria da Silva",
    "cpf": "52998224725",
    "email": "maria@email.com",
    "favoriteColor": "Azul",
    "notes": "Observacao opcional",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Erro (409 — CPF duplicado):**
```json
{
  "success": false,
  "error": "CPF ja cadastrado"
}
```

### GET /api/logs?limit=10&level=error

Retorna logs estruturados do MongoDB com filtros opcionais.
