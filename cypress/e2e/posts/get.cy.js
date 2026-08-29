/// <reference types="cypress" />

describe('Get da rota de /posts', () => {
    it('Retorna Post', () => {
        cy.request({
            method: 'GET',
            url: '/posts',            
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.be.an('array')
            expect(response.body).to.have.length.of.at.least(1)


        })
    });

    it('Retorna Post específico', () => {
        cy.request({
            method: 'GET',
            url: '/posts/1',
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('userId')
            expect(response.body).to.have.property('userId', 1)
            expect(response.body).to.have.property('title')
            expect(response.body).to.have.property('body')
    })

});

it ('Retorna erro para id inexistente', () => {
    cy.request({
        method: 'GET',
        url: '/posts/999',
        failOnStatusCode: false
    }).then((response) => {
        expect(response.status).to.eq(404)
    }) 
});

})

