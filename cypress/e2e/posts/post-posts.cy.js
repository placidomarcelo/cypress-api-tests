/// <reference types="cypress" />
describe('Post da rota de /posts', () => {
    it('Cria um novo Post', () => {
        cy.request({ 
            method: 'POST',
            url: '/posts',
            body: {
                title: 'Meu primeiro Post',
                body: 'Conteúdo do novo post - Marcelo',
                userId: 1 
            }
        }).then((response) => {
            expect(response.status).to.eq(201)  
            expect(response.body).to.have.property('id')
            expect(response.body).to.have.property('title', 'Meu primeiro Post')
            expect(response.body).to.have.property('body', 'Conteúdo do novo post - Marcelo')
            expect(response.body).to.have.property('userId', 1)
        })
    });

})