# Agenda de Contatos Full-Stack 📞

Aplicação web completa do tipo agenda, permitindo a gestão de contatos.  
Desenvolvida como um projeto de estudo para praticar a arquitetura full-stack com API REST e frontend reativo.

---

## 🚀 Features

- **Criar:** Adicionar novos contatos com nome, número, endereço e observações.  
- **Ler:** Visualizar a lista completa de contatos salvos.  
- **Atualizar:** Editar as informações de um contato existente.  
- **Deletar:** Remover um contato da agenda.  
- Interface reativa que atualiza em tempo real, sem recarregar a página.  
- Feedback visual para o usuário após cada operação.  

---

## 🛠️ Arquitetura e Tecnologias

O projeto é dividido em duas partes principais:

- **Front-end:** Construído com React e Vite, responsável por toda a interface do usuário e experiência de uso.  
- **Back-end:** Uma API RESTful construída com Node.js e Express.js, que se comunica com um banco de dados SQLite para persistir os dados.  

---

## ⚙️ Começando

Para rodar este projeto localmente, siga os passos abaixo.

### Pré-requisitos
Você vai precisar ter o **Node.js (versão 18 ou superior)** instalado na sua máquina.

### Instalação e Execução
O projeto requer que o back-end e o front-end sejam executados em **terminais separados**.

---

### 1. Configurando o Back-end (API)

```bash
# 1. Navegue até a pasta do back-end
cd back-end

# 2. Instale as dependências do servidor
npm install

# 3. Inicie o servidor
node server.js

O servidor da API estará rodando em **http://localhost:3000**.  
Deixe este terminal aberto.  

---

## 2. Configurando o Front-end (Aplicação React)

```bash
# 1. Abra um NOVO terminal e navegue até a pasta do front-end
cd front-end

# 2. Instale as dependências do cliente
npm install

# 3. Inicie a aplicação
npm run dev

