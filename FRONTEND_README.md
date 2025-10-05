# Frontend GraphQL Users

Frontend moderno e responsivo para o sistema GraphQL Users, desenvolvido com HTML5, Bootstrap 5 e JavaScript vanilla.

## 🚀 Características

- **Design Responsivo**: Interface adaptável para desktop, tablet e mobile
- **Bootstrap 5**: Framework CSS moderno com componentes prontos
- **Font Awesome**: Ícones profissionais
- **Autenticação JWT**: Sistema completo de login/registro
- **GraphQL Client**: Comunicação direta com a API GraphQL
- **Animações**: Transições suaves e efeitos visuais
- **UX Moderna**: Interface intuitiva e amigável

## 📁 Estrutura de Arquivos

```
frontend/
├── index.html          # Página principal
├── styles.css          # Estilos customizados
├── app.js             # Lógica JavaScript
└── FRONTEND_README.md # Este arquivo
```

## 🎨 Páginas e Funcionalidades

### 1. Página Inicial
- Apresentação do sistema
- Botões para login e registro
- Design atrativo com gradientes

### 2. Login
- Formulário de autenticação
- Validação de campos
- Feedback visual de erros

### 3. Registro
- Formulário de criação de conta
- Validação de dados
- Confirmação de sucesso

### 4. Dashboard
- Estatísticas dos usuários
- Tabela com lista de usuários
- Ações de editar e excluir
- Botão de atualizar

### 5. Perfil
- Edição de dados pessoais
- Atualização em tempo real
- Validação de formulário

## 🔧 Configuração

### Pré-requisitos
- Servidor GraphQL rodando em `http://localhost:4000`
- Navegador moderno com suporte a ES6+

### Instalação
1. Certifique-se que o backend está rodando
2. Abra o arquivo `index.html` em um navegador
3. Ou use um servidor local (recomendado):

```bash

# Com Node.js (http-server)
npx http-server

```

## 🎯 Funcionalidades Implementadas

### Autenticação
- ✅ Login com email e senha
- ✅ Registro de novos usuários
- ✅ Logout seguro
- ✅ Persistência de sessão (localStorage)
- ✅ Verificação automática de token

### Gerenciamento de Usuários
- ✅ Listar todos os usuários
- ✅ Visualizar perfil do usuário logado
- ✅ Editar dados do perfil
- ✅ Excluir usuários
- ✅ Estatísticas em tempo real

### Interface
- ✅ Design responsivo
- ✅ Animações e transições
- ✅ Feedback visual (loading, alerts)
- ✅ Validação de formulários
- ✅ Ícones Font Awesome

## 🔌 Integração com GraphQL

O frontend se comunica com o backend através de requisições HTTP POST para o endpoint GraphQL:

```javascript
const GRAPHQL_ENDPOINT = 'http://localhost:4000/graphql';
```

### Exemplo de Query
```javascript
const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
    },
    body: JSON.stringify({
        query: `
            query {
                users {
                    id
                    name
                    email
                }
            }
        `
    })
});
```

## 🎨 Personalização

### Cores
As cores podem ser personalizadas no arquivo `styles.css`:

```css
:root {
    --primary-color: #0d6efd;
    --success-color: #198754;
    --danger-color: #dc3545;
    /* ... outras cores */
}
```

### Animações
As animações podem ser ajustadas nas classes CSS:
- `.fade-in`: Animação de entrada suave
- `.slide-in`: Animação de deslize lateral

## 📱 Responsividade

O design é totalmente responsivo com breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 992px
- **Desktop**: > 992px

## 🔒 Segurança

- Tokens JWT armazenados no localStorage
- Verificação automática de autenticação
- Headers de autorização em todas as requisições
- Validação de dados no frontend

## 🐛 Solução de Problemas

### Erro de CORS
Se houver problemas de CORS, configure o backend para aceitar requisições do frontend.

### Token Expirado
O sistema verifica automaticamente a validade do token e faz logout se necessário.

### Conexão com Backend
Verifique se o servidor GraphQL está rodando na porta 4000.

## 📄 Licença

Este frontend foi desenvolvido para complementar o projeto GraphQL Users.
```

Agora vou criar um arquivo de configuração para facilitar o desenvolvimento:

```json:package.json
{
  "name": "graphql-users-frontend",
  "version": "1.0.0",
  "description": "Frontend moderno para o sistema GraphQL Users",
  "main": "index.html",
  "scripts": {
    "start": "npx http-server -p 8000 -o",
    "dev": "npx live-server --port=8000 --open=/index.html",
    "build": "echo 'Frontend estático - não requer build'",
    "serve": "python -m http.server 8000"
  },
  "keywords": [
    "graphql",
    "frontend",
    "bootstrap",
    "javascript",
    "users",
    "authentication"
  ],
  "author": "Seu Nome",
  "license": "MIT",
  "devDependencies": {
    "http-server": "^14.1.1",
    "live-server": "^1.2.2"
  }
}
```

E finalmente, vou criar um arquivo de configuração para o servidor de desenvolvimento:

```html:dev-server.html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
   
</head>
