
describe('Fluxos básicos da aplicação', () => {

  it('Deve acessar a página de login', () => {
    cy.visit('/commands/actions')
    cy.contains('Actions').should('be.visible')
  })

  it('Validação de campo obrigatório', () => {
    cy.visit('/commands/actions')
    cy.get('.action-email')
      .type('qa.teste@email.com')
      .should('have.value', 'qa.teste@email.com')
  })

  it('Simulação de envio de formulário', () => {
    cy.visit('/commands/actions')
    cy.get('.action-form').within(() => {
      cy.get('.action-email').type('qa@email.com')
      cy.get('.action-btn').click()
    })
  })

})
