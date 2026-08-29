/// <reference types="cypress" />
describe('PUT da rota de /posts', () => {
    it('Atualiza um Post existente', () => {

       
        const newPost = {
            title: 'Meu primeiro Post',
            body: 'Conteúdo do novo post - Marcelo',
            userId: '1'
        }

        const newPostEdited = {
            title: 'Meu primeiro Post EDITADO',
            body: 'Conteúdo do novo post - Marcelo EDITADO',
            userId: '1'
        }

        cy.request({ 
            method: 'POST',
            url: '/posts',
            body: newPost
            
        }).then((response) => {
            expect(response.status).to.eq(201) 
            cy.request({
                method: 'PUT',
                url: '/posts/1', 
                body: newPostEdited
            }).then((response) => {
                expect(response.status).to.eq(200)
                expect(response.body).to.have.property('title', newPostEdited.title)

            })
        })
    });
})
