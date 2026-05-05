import { el } from "./el";

export class CartPage {
  addCart() {
    cy.contains(el.addCart).click();
  }

  carrrinho(car) {
    cy.get(el.carrinho).should("have.text", car);

    cy.get(el.carClick).click();
  }

  dashCarValidade() {
    cy.contains(el.carValidaded).should("be.visible");
  }

  removeCart() {
    cy.get(el.removerCart).click();
  }
}
