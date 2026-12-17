# 📝 To-Do API

API REST de lista de tarefas com interface web, feita com **Node.js**, **Express** e **SQLite**. Os dados ficam salvos em banco e sobrevivem ao reinício do servidor.

![Screenshot da aplicação](docs/screenshot.png)

<!-- Demo online: https://seu-link.onrender.com -->

## ✨ Funcionalidades

- Criar, listar, concluir, editar e excluir tarefas
- Persistência em SQLite (sem precisar instalar banco separado)
- Validação de dados e respostas de erro padronizadas
- Testes automatizados com o test runner nativo do Node
- Interface web simples servida pela própria API

## 🛠️ Tecnologias

- [Node.js](https://nodejs.org/) (v22 ou superior, por causa do `node:sqlite`)
- [Express](https://expressjs.com/)
- SQLite (módulo nativo `node:sqlite`)
- HTML, CSS e JavaScript puro no front-end

## 🚀 Como rodar

```bash
# 1. Clonar o repositório
git clone https://github.com/felipedumpierre/todo-api.git
cd todo-api

# 2. Instalar as dependências
npm install

# 3. Iniciar em modo desenvolvimento
npm run dev
```

Acesse **http://localhost:3000**.

### Scripts disponíveis

| Comando       | Descrição                                      |
| ------------- | ---------------------------------------------- |
| `npm start`   | Inicia o servidor                              |
| `npm run dev` | Inicia com reinício automático ao salvar       |
| `npm test`    | Executa os testes automatizados                |

## 📡 Endpoints

Base URL: `/api/tarefas`

| Método   | Rota               | Descrição                          |
| -------- | ------------------ | ---------------------------------- |
| `GET`    | `/api/tarefas`     | Lista todas as tarefas             |
| `POST`   | `/api/tarefas`     | Cria uma tarefa                    |
| `PUT`    | `/api/tarefas/:id` | Atualiza título e/ou status        |
| `DELETE` | `/api/tarefas/:id` | Exclui uma tarefa                  |

### Exemplos

**Criar tarefa**

```bash
curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Estudar API"}'
```

Resposta `201 Created`:

```json
{ "id": 1, "titulo": "Estudar API", "concluida": false }
```

**Marcar como concluída**

```bash
curl -X PUT http://localhost:3000/api/tarefas/1 \
  -H "Content-Type: application/json" \
  -d '{"concluida":true}'
```

Resposta `200 OK`:

```json
{ "id": 1, "titulo": "Estudar API", "concluida": true }
```

### Códigos de resposta

| Código | Significado                                   |
| ------ | --------------------------------------------- |
| `200`  | Sucesso                                       |
| `201`  | Tarefa criada                                 |
| `204`  | Tarefa excluída (sem conteúdo)                |
| `400`  | Dados inválidos (ex.: título vazio)           |
| `404`  | Tarefa não encontrada                         |

## 🧪 Testes

```bash
npm test
```

Os testes usam um banco em memória, então não alteram os dados reais.

## 📁 Estrutura do projeto

```
todo-api/
├── public/            # Front-end (HTML, CSS e JS)
├── src/
│   ├── routes/
│   │   └── tarefas.js # Rotas da API
│   ├── app.js         # Configuração do Express
│   └── db.js          # Conexão e criação da tabela SQLite
├── tests/
│   └── api.test.js    # Testes automatizados
├── server.js          # Ponto de entrada
└── package.json
```

## 🔮 Próximos passos

- [ ] Autenticação de usuários (JWT)
- [ ] Filtros (pendentes / concluídas)
- [ ] Edição de título pela interface
- [ ] Deploy online
- [ ] CI com GitHub Actions

## 📄 Licença

Distribuído sob a licença MIT.

## 👤 Autor

Feito por Felipe Dumpierre · [GitHub](https://github.com/felipedumpierre2026) · [LinkedIn](https://linkedin.com/in/seu-perfil)