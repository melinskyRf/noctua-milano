# Noctua Milano

Site de restaurante em Milão com menu, galeria e formulário de reserva.

## Como explorar

Percorra o menu, explore as fotos do salão e abra a seção de reservas. Confira os campos obrigatórios antes de enviar.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/components/ReservationsSection.tsx`](src/components/ReservationsSection.tsx)
- [Dependências e comandos](package.json)

Atualize pratos em MenuSection e confira se há um destino de atendimento configurado antes de aceitar reservas reais.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
