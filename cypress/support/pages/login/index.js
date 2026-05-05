import { el } from "./el";

export class LoginPage {
  go() {
    cy.visit("/");
  }

  form(userLogin) {
    if (userLogin.username) {
      cy.get(el.username).type(userLogin.username);
    }
    if (userLogin.password) {
      cy.get(el.password).type(userLogin.password);
    }
  }

  submit() {
    cy.get(el.buttonLogin).click();
  }

  shouldTextTitle(textValidade) {
    cy.get(el.shouldTextTitle).should("have.text", textValidade);
  }

  shouldTextoError(messgemError) {
    cy.get("h3").should("be.visible").and("have.text", messgemError);
  }
}
