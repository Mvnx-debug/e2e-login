# e2e-login

Este repositório é um exemplo que eu criei para testar um fluxo de login usando testes end-to-end (E2E) com NestJS.

## O que eu fiz ✅
- Mudei/criei `src/app.module.ts` e `src/main.ts` porque os testes esperavam os arquivos em `src/` (corrigi a estrutura). 🔧
- Adicionei dependências do Nest/Jest no `package.json` e rodei `npm install` para evitar conflitos de versão. 🧩
- Corrigi um typo em `src/auth/auth.service.ts` (`acess_token` → `access_token`). ✨
- Ajustei o teste `test/auth.e2e-spec.ts` com um cast (`as unknown as INestApplication`) para contornar incompatibilidades de tipo em ambientes com múltiplas cópias do Nest. 🛠️
- Rodei os testes E2E e eles passaram localmente. ✅

---

## Como rodar 💡

Pré-requisitos:
- Node.js (recomendo >= 16)
- npm

Passos rápidos:

```bash
npm install
npm run test:e2e
```

Saída esperada (resumo):

```
PASS  test/auth.e2e-spec.ts
  AuthController (e2e)
    √ should login successfully
    √ should fail login with invalid credentials
```

Para rodar a aplicação localmente (opcional):

```bash
npm run start:dev
```
A API ficará disponível em `http://localhost:3000`.

---

## Arquivos alterados 🔍
- `src/app.module.ts` (adicionado)
- `src/main.ts` (adicionado)
- `src/auth/auth.service.ts` (corrigido `access_token`)
- `test/auth.e2e-spec.ts` (pequena adaptação de tipos)
- `package.json` (adição de dependências e devDependencies necessárias)

---

## Observações importantes ⚠️

- Em alguns ambientes pode haver *hoisting* (dependências instaladas em diretórios pai). Isso pode causar conflitos de tipo entre cópias diferentes do `@nestjs/*`. Por isso instalei as dependências localmente no `package.json` para evitar esses conflitos.

- O cast em `test/auth.e2e-spec.ts` (`as unknown as INestApplication`) é um paliativo para compatibilidade de tipos em ambientes com múltiplas cópias do Nest; o ideal é garantir apenas uma versão do Nest na árvore de dependências.

---






