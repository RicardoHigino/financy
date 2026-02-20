# Financy - Gestão Financeira Pessoal

Aplicação fullstack para organização e controle de finanças pessoais, desenvolvida como desafio prático da Fase 3 da Pós-graduação Tech Developer 360º (Rocketseat).

## Funcionalidades

- Autenticação de usuários (login e cadastro)
- Dashboard com visão geral do saldo, receitas e despesas
- Gerenciamento completo de transações (CRUD)
- Gerenciamento de categorias personalizadas
- Filtros por tipo, categoria e período
- Perfil do usuário editável

## Tecnologias

### Backend

- Node.js + TypeScript
- Express 5 + Apollo Server (GraphQL)
- Prisma ORM + SQLite
- JWT para autenticação

### Frontend

- React 19 + TypeScript
- Vite
- Apollo Client (GraphQL)
- TailwindCSS + ShadcnUI
- Zustand (gerenciamento de estado)
- React Router DOM

## Como rodar

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run migrate
npm run seed
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Layout

- [Figma](https://www.figma.com/community/file/1580994817007013257)
