# Webhook Discord

Este projeto tem como objetivo demonstrar a integração de um **formulário de contato** com um **Webhook do Discord**, utilizando um backend simples em **Express** e um frontend em **React (Vite)**.

A aplicação foi construída com foco em **boas práticas**, **organização de código** e **aprendizado**, servindo como base para estudos e projetos reais.

---

## Funcionalidades

- Envio de mensagens para um canal do Discord via Webhook
- Formulário de contato com validação no frontend
- Backend atuando como proxy para evitar problemas de CORS
- Estrutura organizada seguindo boas práticas de separação de responsabilidades

---

## Objetivos de Aprendizado

- Elevar o conhecimento em **backend** utilizando **Node.js e Express**
- Compreender o uso de **webhooks** e integração com APIs externas
- Aprimorar habilidades em **frontend** com **React + Vite**
- Aplicar validação de formulários utilizando **React Hook Form** e **Zod**
- Entender conceitos básicos de **CORS** e segurança em aplicações web

---

## Tecnologias Utilizadas

### Backend
- Node.js
- Express
- CORS
- dotenv

### Frontend
- React
- Vite
- React Hook Form
- Zod
- Axios
- TailwindCSS

---

## 📂 Estrutura do Projeto

```txt
webhook-discord/
├── server/
│   ├── src/
│   │   ├── app/
│   │   │   └── models/
│   │   │   │    └── ContactMessage.ts
│   │   │   └── useCases/
│   │   │       └── contact/
│   │   │           └── create.ts
│   │   │           └── create.service.ts
│   │   ├── router.ts
│   │   └── index.ts
│   └── package.json
│
└── web/
│   ├── src/
│   │   ├── app/
│   │   │   └── services/
│   │   │       └── contact/
│   │   │       │   └── create.ts
│   │   │       └── httpClient.ts
│   │   └── app.tsx
│   │   └── main.tsx
│   └── package.json
