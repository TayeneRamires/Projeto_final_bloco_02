# 🏥 CRUD Farmácia — NestJS
Projeto Final – Bloco 02 | Generation Brasil

## 📌 Descrição do Projeto
Este projeto consiste no desenvolvimento de um Backend para uma Farmácia, utilizando NestJS, com o objetivo de gerenciar Usuários, Produtos e Categorias, seguindo boas práticas de desenvolvimento backend.

O sistema foi desenvolvido como parte da Atividade Prática – CRUD Farmácia, referente ao Performance Goal Check – Bloco 02 da Generation Brasil.

---

## 🎯 Objetivo
Construir uma API REST capaz de:
- Manipular dados de Usuários
- Manipular dados de Categorias
- Manipular dados de Produtos
- Relacionar Produtos a Categorias e Usuários
- Aplicar boas práticas de arquitetura e versionamento

---

## 🛠️ Tecnologias Utilizadas
- Node.js
- NestJS
- TypeScript
- TypeORM
- MySQL
- Class-validator
- Git e GitHub
- Insomnia

---

## 🌿 Organização de Branches

- main: branch principal do projeto
- config: configuração inicial do projeto e banco de dados
- crud-categoria: CRUD completo de Categoria
- crud-produto: CRUD completo de Produto com relacionamentos
- feature-crud-usuario: CRUD completo de Usuário
- features (opcional): implementações extras

---

## 📦 Funcionalidades

### CRUD de Usuário
- Criar usuário
- Listar usuários
- Buscar usuário por ID
- Buscar usuário por e-mail (usuario)
- Atualizar usuário
- Deletar usuário

Relacionamento:
- Um usuário pode estar associado a vários produtos (OneToMany)

---

### CRUD de Categoria
- Criar categoria
- Listar categorias
- Buscar categoria por ID
- Buscar categoria por descrição
- Atualizar categoria
- Deletar categoria

Relacionamento:
- Uma categoria pode estar associada a vários produtos (OneToMany)

---

### CRUD de Produto
- Criar produto
- Listar produtos
- Buscar produto por ID
- Buscar produto por nome
- Atualizar produto
- Deletar produto

Relacionamentos:
- Produto pertence a uma Categoria (ManyToOne)
- Produto pertence a um Usuário (ManyToOne)

---

## 🔗 Relacionamentos Entre Entidades

- Produto → Categoria (ManyToOne)
- Produto → Usuário (ManyToOne)
- Categoria → Produto (OneToMany)
- Usuário → Produto (OneToMany)

---

## 🧪 Testes
Os endpoints da API foram testados utilizando o Insomnia, validando as operações CRUD e os relacionamentos entre as entidades.

---

## ⏱️ Tempo de Desenvolvimento
Projeto desenvolvido individualmente com tempo máximo de 4 horas e 35 minutos.

---

## 📚 Boas Práticas Aplicadas
- Arquitetura em camadas (Controller, Service e Entity)
- Validação de dados com class-validator
- Relacionamentos entre entidades com TypeORM
- Versionamento com Git e GitHub
- Commits semânticos (feat, fix, etc.)
- Organização e clareza no código

---

## 👩‍💻 Autora
**Tayene Ramires**  
Estudante de Sistemas de Informação | Full Stack em formação  
JavaScript • TypeScript • Node.js • NestJS • HTML • CSS • SQL


