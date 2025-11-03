# 🛒 E-Commerce Microservices System

Este projeto é uma aplicação **e-commerce distribuída por microserviços**, desenvolvida com **Node.js**, **Express**, **Sequelize**, **JWT**, e **React** no front-end.  
O sistema está dividido em quatro serviços principais, além de um gateway API:

- **auth-service** → autenticação e controle de usuários  
- **catalog-service** → catálogo de produtos  
- **cart-service** → gerenciamento de carrinho  
- **payment-service** → processamento de pagamento  
- **api-gateway** → ponto de entrada único que roteia as requisições  

---

## 🚀 Tecnologias Utilizadas

### Backend
- Node.js + Express  
- Sequelize (ORM)  
- JWT (Autenticação)  
- Dotenv  
- PostgreSQL ou MySQL (configurável via `.env`)  
- Axios (comunicação entre microserviços)  

### Frontend
- React + Vite ou Create React App  
- Axios  
- Bootstrap 5  
- React Toastify  
- React Router DOM  

---

## 🧩 Estrutura do Projeto

```
e-commerce/
│
├── api-gateway/
│   ├── src/
│   └── package.json
│
├── auth-service/
│   ├── src/
│   └── package.json
│
├── catalog-service/
│   ├── src/
│   └── package.json
│
├── cart-service/
│   ├── src/
│   └── package.json
│
├── payment-service/
│   ├── src/
│   └── package.json
│
└── ecommerce-frontend/
    ├── src/
    └── package.json
```

---

## ⚙️ Pré-requisitos

Antes de iniciar, instale:

- [Node.js](https://nodejs.org/) (versão 18+)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [PostgreSQL](https://www.postgresql.org/) ou [MySQL](https://www.mysql.com/)

---

## 🔑 Configuração do Banco de Dados

Cada serviço (auth, catalog, cart, payment) possui seu próprio `.env`.  
Exemplo básico para `catalog-service`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=root
DB_NAME=catalog_db
DB_DIALECT=mysql
PORT=4001
JWT_SECRET=seuSegredoJWT
```

**Crie um banco para cada serviço**, ou use o mesmo banco com nomes diferentes.

---

## 🧠 Decision Model

Alguns serviços utilizam um arquivo `decision-model.json` para ativar ou desativar features, como:

```json
{
  "features": {
    "comments": { "enabled": true },
    "discount": { "enabled": false }
  }
}
```

Esse modelo é carregado automaticamente no serviço correspondente.

---

## 🏃‍♂️ Como Rodar o Projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/mauriciomateus02/Loja-Virtual.git
cd Loja-Virtual
```

---

### 2️⃣ Instalar as dependências de todos os serviços

Execute nas pastas:

```bash
cd api-gateway && npm install
cd ../auth-service && npm install
cd ../catalog-service && npm install
cd ../cart-service && npm install
cd ../payment-service && npm install
cd ../ecommer-frontend && npm install
```

---

### 3️⃣ Subir o banco de dados

Certifique-se de que o **MySQL/PostgreSQL** está rodando e as credenciais batem com os `.env` dos serviços.

---

### 4️⃣ Rodar os microserviços

Em terminais separados (ou usando **npm-run-all** / **pm2**), execute:

```bash
# Na pasta de cada serviço
npm start
```

As portas padrão são:
| Serviço | Porta |
|----------|--------|
| auth-service | 4000 |
| catalog-service | 4001 |
| cart-service | 4002 |
| payment-service | 4003 |
| api-gateway | 4005 |
| frontend | 3001 |

---

### 5️⃣ Rodar o Front-end

```bash
cd ecommer-frontend
npm start
```

A aplicação abrirá em [http://localhost:3001](http://localhost:3001)

---

## 🔐 Autenticação

- O login gera um **token JWT**.
- O token é armazenado no **localStorage**.
- Todas as rotas protegidas enviam:
  ```js
  headers: { Authorization: `Bearer ${token}` }
  ```

---

## 💬 Funcionalidades

- Login e Registro de usuários
- Listagem de produtos (com imagem)
- Adição ao carrinho
- Checkout com PIX ou cartão
- Sistema de descontos dinâmico
- Comentários em produtos (controlado via decision model)
- Painel admin com configuração de features

---

## 🧰 Scripts Úteis

Rodar todos os serviços com **PM2**:

```bash
pm2 start ecosystem.config.js
```

Resetar banco de dados (em cada serviço):

```bash
npm run seed
```

---

## 🧪 Teste rápido

1. Inicie `auth-service` e `catalog-service`
2. Registre um usuário via `/api/auth/register`
3. Faça login e obtenha o token JWT
4. Acesse o front-end e adicione produtos ao carrinho
5. Finalize o pagamento via PIX ou cartão

---
