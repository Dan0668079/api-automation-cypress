/// <reference types="cypress"/>
//? Funcionalidade

describe("Buscar Dispositivo", () => {
    // cenário de teste
    it("Buscar Dispositivo existente", () => {
        // Ações - request
        cy.request({
            method: "GET",
            url: 'https://api.restful-api.dev/objects/7',
        }).then((resposta) => {
            // Asserções para dispositivo existente
            expect(resposta.status).to.equal(200);
            
            // Valida as propriedades e seus valores exatos
            expect(resposta.body.id).to.equal("7");
            expect(resposta.body.name).to.equal("Apple MacBook Pro 16");
            
            // Valida o objeto 'data' e suas propriedades internas
            expect(resposta.body.data.year).to.equal(2019);
            expect(resposta.body.data.price).to.equal(1849.99);
            expect(resposta.body.data['CPU model']).to.equal("Intel Core i9");
            expect(resposta.body.data['Hard disk size']).to.equal("1 TB");
        });
    });

    // cenário de teste
    it("Buscar Dispositivo inexistente", () => {
        // Ações - request
        cy.request({
            method: "GET",
            url: 'https://api.restful-api.dev/objects/xpto',
            failOnStatusCode: false
        }).then((resposta) => {
            console.log("===> resposta do Finotti: ", resposta);

            expect(resposta.status).to.equal(404);
            expect(resposta.body.error).to.equal("Oject with id=xpto was not found.");
        });
    });

    // cenário de teste
    it("Buscar Dispositivo com string", () => {
        cy.request({
            method: "GET",
            url: 'https://api.restful-api.dev/objects/invalid_id_string',
            failOnStatusCode: false
        }).then((resposta) => {
            expect(resposta.status).to.equal(404);
            expect(resposta.body.error).to.equal("Oject with id=invalid_id_string was not found.");
        });
    });
});