# API de Projetos e Tarefas

API RESTful desenvolvida para a disciplina de Serviços Web (PF_CC.44).

---

## 📌 Descrição do domínio

A aplicação tem como objetivo gerenciar projetos e suas respectivas tarefas.

- Um projeto pode possuir várias tarefas
- Cada tarefa pertence a um único projeto

Esse relacionamento caracteriza uma associação do tipo um-para-muitos (1:N).

---

## 🛠️ Tecnologias utilizadas

- Node.js
- Express
- PostgreSQL
- Sequelize (ORM)
- JWT (autenticação)
- Swagger / OpenAPI (documentação)
- Postman(testes)

---

## 🚀 Como executar o projeto localmente

## 1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd api-projetos-tarefas

## 2. Instalar dependências
npm install

## 3. Configurar o banco de dados

Crie um banco no PostgreSQL com o nome:

CREATE DATABASE api_projetos_tarefas;

## 4. Configurar variáveis de ambiente

Crie um arquivo .env na raiz do projeto com:

PORT=3000

DB_HOST=localhost
DB_PORT=5432 'aqui é a porta que está o banco que você vai criar'
DB_NAME=api_projetos_tarefas 'nome do DB que você criou'
DB_USER=postgres 'usuario do seu postgre'
DB_PASSWORD=sua_senha 

JWT_SECRET=segredo_super_seguro
# 5. Executar o projeto
npm run dev

# Seguindo este tutorial já é possível rodar o codigo localmente

# Para acessar a documentação do Swagger acesse: http://localhost:3000/api-docs

# O usuario padrão utilizado na versão 2 deste projeto é : 
{
  "username": "admin",
  "password": "123456"
}

#O projeto está atualmente na fase 3 em desenvolvimento e testes