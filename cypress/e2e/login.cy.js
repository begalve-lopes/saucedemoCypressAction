import { LoginPage } from "../support/pages/login";

describe("template spec", () => {
  context("login", function () {
    beforeEach(function () {
      const loginPage = new LoginPage();
      loginPage.go();
    });

    it("Login sucesso", function () {
      const userLogin = {
        username: "standard_user",
        password: "secret_sauce",
      };

      const loginPage = new LoginPage();

      loginPage.form(userLogin);
      loginPage.submit();
      loginPage.shouldTextTitle("Products");
    });

    it("Login sem os dados", function () {
      const userLogin = {
        username: "",
        password: "",
      };

      const loginPage = new LoginPage();
      loginPage.form(userLogin);
      loginPage.submit();
      loginPage.shouldTextoError("Epic sadface: Username is required");
    });

    it("Login com o username", function () {
      const userLogin = {
        username: "standard_user",
        password: "",
      };

      const loginPage = new LoginPage();
      loginPage.form(userLogin);
      loginPage.submit();
      loginPage.shouldTextoError("Epic sadface: Password is required");
    });

    it("Login com o password", function () {
      const userLogin = {
        username: "",
        password: "secret_sauce",
      };

      const loginPage = new LoginPage();
      loginPage.form(userLogin);
      loginPage.submit();
      loginPage.shouldTextoError("Epic sadface: Username is required");
    });

    it("Login com dados incorrento", function () {
      const userLogin = {
        username: "dwddwdw",
        password: "sdsdsdd",
      };

      const loginPage = new LoginPage();
      loginPage.form(userLogin);
      loginPage.submit();
      loginPage.shouldTextoError(
        "Epic sadface: Username and password do not match any user in this service",
      );
    });

    it("Login com username correto e password errado", function () {
      const userLogin = {
        username: "standard_user",
        password: "123",
      };

      const loginPage = new LoginPage();
      loginPage.form(userLogin);
      loginPage.submit();
      loginPage.shouldTextoError(
        "Epic sadface: Username and password do not match any user in this service",
      );
    });

    it("Login com username errado e password certa", function () {
      const userLogin = {
        username: "dddd",
        password: "1secret_sauce23",
      };

      const loginPage = new LoginPage();
      loginPage.form(userLogin);
      loginPage.submit();
      loginPage.shouldTextoError(
        "Epic sadface: Username and password do not match any user in this service",
      );
    });
  });
});
