/// <reference types="cypress" />
describe('DELETE /posts', () => {
    it('Deleta um Post existente', () => {
        cy.request({
            method: 'DELETE',
            url: '/posts/1'
        }).then((response) => {
            expect(response.status).to.eq(200)
        })
    })
})