import request from "supertest";
import { describe, it, after } from "mocha";
import app from "../app.js";
import { expect } from "chai";
import mongoose from "mongoose";

const requester = request(app);

let cookie; 

describe("Sessions API", () => {

  it("Debe registrar un usuario", async () => {
    const user = {
      first_name: "Test",
      last_name: "User",
      email: "test@test.com",
      password: "123456"
    };

    const res = await requester
      .post("/api/sessions/register")
      .send(user);

    expect(res.status).to.equal(200);
  });

  it("Debe loguear al usuario y devolver una cookie", async () => {
    const res = await requester
      .post("/api/sessions/login")
      .send({
        email: "test@test.com",
        password: "123456"
      });

    cookie = res.headers["set-cookie"][0]; 

    expect(res.status).to.equal(200);
    expect(cookie).to.exist;
  });

  it("Debe devolver el usuario actual (/current)", async () => {
    const res = await requester
      .get("/api/sessions/current")
      .set("Cookie", cookie); 

    expect(res.status).to.equal(200);
    expect(res.body.payload.email).to.equal("test@test.com");
  });

  it("Debe fallar el login con password incorrecta", async () => {
    const res = await requester
      .post("/api/sessions/login")
      .send({
        email: "test@test.com",
        password: "wrongpassword"
      });

    expect(res.status).to.be.oneOf([401, 400]);
  });

   after(async () => {
    await mongoose.connection.collection("users").deleteMany({});
    await mongoose.connection.close();
  });

});