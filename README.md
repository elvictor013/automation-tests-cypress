
# Automação de Testes com Cypress

Projeto de exemplo de automação de testes end-to-end utilizando Cypress.

## Objetivo
Demonstrar a automação de cenários críticos de uma aplicação web utilizando boas práticas de testes.

## Cenários Automatizados

### Acesso à página
Dado que o usuário acessa a aplicação  
Quando ele navega para a página de ações  
Então os elementos principais devem estar visíveis

### Validação de campo
Dado que o usuário acessa um formulário  
Quando ele preenche o campo de email  
Então o valor digitado deve ser validado

### Envio de formulário
Dado que o usuário preenche os campos obrigatórios  
Quando o formulário é enviado  
Então a aplicação deve processar a requisição

## Como executar

Clone o repositório

git clone https://github.com/seuusuario/automation-tests-cypress.git

Instale as dependências

npm install

Abrir interface do Cypress

npx cypress open

Rodar testes em modo headless

npx cypress run
