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

Evolução do projeto
Versão 1.0.0
CRUD de projetos e tarefas
Integração com PostgreSQL
Sem autenticação

Versão 2.0.0
Implementação de autenticação JWT
Middleware de proteção de rotas
Usuário fixo para login

Versão 3.0.0 (Atual)
Cadastro de usuários no banco de dados
Login consultando usuários persistidos
Senhas armazenadas com hash usando bcrypt
JWT gerado a partir do usuário autenticado
Rotas protegidas funcionando corretamente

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

#O projeto está atualmente na fase 3 em desenvolvimento e testes.
Antes de realizar login, é necessário cadastrar um usuário:

Endpoint:
POST /usuarios
Exemplo:
{
  "username": "eliel",
  "password": "123456"
}

# Endpoint:
POST /auth/login
Exemplo:
{
  "username": "eliel",
  "password": "123456"
}
Retorno:
{
  "message": "Login realizado com sucesso",
  "token": "SEU_TOKEN"
}

# Após o login, o token deve ser enviado nas requisições protegidas:

Authorization: Bearer SEU_TOKEN

# Rotas da API
 Autenticação
Método	Rota	Descrição
POST	/auth/login	Realiza login e retorna token

 Usuários
Método	Rota	Descrição
POST	/usuarios	Cadastra um novo usuário
GET	/usuarios	Lista usuários cadastrados

 Projetos
Método	Rota	Protegida	Descrição
GET	/projetos	❌ Não	Lista todos os projetos
GET	/projetos/:id	❌ Não	Busca projeto por ID
POST	/projetos	✅ Sim	Cria um projeto
PUT	/projetos/:id	✅ Sim	Atualiza um projeto
DELETE	/projetos/:id	✅ Sim	Remove um projeto

 Tarefas
Método	Rota	Protegida	Descrição
GET	/tarefas	❌ Não	Lista todas as tarefas
GET	/tarefas/:id	❌ Não	Busca tarefa por ID
POST	/tarefas	✅ Sim	Cria uma tarefa
PUT	/tarefas/:id	✅ Sim	Atualiza uma tarefa
DELETE	/tarefas/:id	✅ Sim	Remove uma tarefa