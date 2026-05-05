import { LoginPage } from "../support/pages/login";
import { CartPage } from "../support/pages/cart";

describe("rabalhando com o Carrinho", function () {
  beforeEach(function () {
    const LoginUser = {
      username: "standard_user",
      password: "secret_sauce",
    };

    const loginPage = new LoginPage();
    loginPage.go();
    loginPage.form(LoginUser);
    loginPage.submit();
    loginPage.shouldTextTitle("Products");
  });

  it("Adicionar ao carrinho", function () {
    const cartPage = new CartPage();
    cartPage.addCart();
    cartPage.carrrinho("1");
    cartPage.dashCarValidade();
    cartPage.removeCart();
  });
});
