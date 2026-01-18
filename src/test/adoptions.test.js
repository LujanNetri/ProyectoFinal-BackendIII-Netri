import request from "supertest";
import { expect } from "chai";
import { usersService, petsService, adoptionsService } from "../services/index.js";
import app from "../app.js";


describe("Adoptions API", function () {

  this.timeout(10000);

  let userId;
  let petId;

  before(async function () {

    const registerRes = await request(app)
      .post("/api/sessions/register")
      .send({
        first_name: "Lujan",
        last_name: "Netri",
       email: `lujan${Date.now()}@test.com`,
        password: "123456"
      });

    userId = registerRes.body.payload;
    console.log(registerRes.body);

    const petRes = await request(app)
      .post("/api/pets")
      .send({
        name: "Lorenza",
        specie: "dog",
        birthDate: "2015-01-06"
      });

    petId = petRes.body.payload._id;
  });

  it("Debe obtener todas las adopciones", async function () {
    const res = await request(app)
      .get("/api/adoptions");

    expect(res.status).to.equal(200);
    expect(res.body.payload).to.be.an("array");
  });

  it("Debe crear una adopción correctamente", async function () {
    const res = await request(app)
      .post(`/api/adoptions/${userId}/${petId}`);

    expect(res.status).to.equal(200);
    expect(res.body.status).to.equal("success");
  });

  it("Debe fallar si la mascota ya fue adoptada", async function () {
    const res = await request(app)
      .post(`/api/adoptions/${userId}/${petId}`);

    expect(res.status).to.equal(400);
    expect(res.body.status).to.equal("error");
  });

});
