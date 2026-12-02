# 🛒 Gerador de QR Code e Senhas para E-commerce

Ferramenta de linha de comando (CLI) feita com **Node.js** que gera QR Codes para links ou chaves de pagamento e senhas configuráveis.

> Desafio de projeto da formação Node.js da [DIO](https://www.dio.me).

## Funcionalidades

- **QR Code**: gera o código direto no terminal a partir de um link, em tamanho normal ou reduzido.
- **Senha**: gera uma senha aleatória com o tamanho e os tipos de caractere definidos no `.env`.

## Tecnologias

- **Node.js** com módulos ES (`import`/`export`)
- [`prompt`](https://www.npmjs.com/package/prompt): perguntas no terminal
- [`qrcode-terminal`](https://www.npmjs.com/package/qrcode-terminal): desenha o QR Code no terminal
- [`chalk`](https://www.npmjs.com/package/chalk): cores no terminal
- `node:crypto`: sorteio seguro dos caracteres da senha
- `--env-file` do Node: lê as configurações do `.env` sem biblioteca extra

## Como rodar

Pré-requisito: Node.js 20 ou mais recente.

```bash
npm install
cp .env.example .env
npm start
```

Escolha `1` para QR Code ou `2` para senha.

### Configurar a senha

No arquivo `.env`:

```env
UPPERCASE_LETTERS=false   # letras maiúsculas
LOWERCASE_LETTERS=false   # letras minúsculas
NUMBERS=true              # números
SPECIAL_CHARACTERS=true   # !@#$%^&*()-_
PASSWORD_LENGTH=12        # tamanho da senha
```

## Estrutura

```text
src/
├── index.js        # menu principal
├── prompts/        # perguntas feitas ao usuário
└── services/
    ├── qr-code/    # geração do QR Code
    └── password/   # geração da senha
```
