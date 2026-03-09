# 🛒 QR Code & Password Generator for E-commerce

Este projeto foi desenvolvido como parte de um desafio prático da **DIO (Digital Innovation One)**. É uma ferramenta de linha de comando (CLI) construída em Node.js, focada em utilitários para e-commerce, permitindo a geração de QR Codes e senhas seguras.

## 🚀 Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript.
- **Inquirer/Prompt-sync**: Para interação via terminal.
- **QRCode Terminal**: Para geração de códigos diretamente no console.
- **Dotenv**: Gerenciamento de variáveis de ambiente.

## 🛠️ Funcionalidades

- **Gerador de QR Code**: Cria QR Codes personalizados para links ou chaves de pagamento.
- **Gerador de Senhas**: Cria senhas seguras com diferentes níveis de complexidade.
- **Interface Interativa**: Menu simples e direto no terminal.

## 📂 Estrutura do Projeto

```text
src/
 ├── prompts/      # Lógica de interação com o usuário
 ├── services/     # Regras de negócio (QR Code e Senha)
 └── index.js      # Ponto de entrada do projeto
