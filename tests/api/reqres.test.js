import fetch from "node-fetch";
import { expect } from "chai";
import Ajv from "ajv";

import getUserSchema from "../schema/getUserSchema.js";
import createUserSchema from "../schema/createUserSchema.js";

describe("Reqres API Automation", function () {
  it("GET Single User", async function () {
    const response = await fetch("https://reqres.in/api/users/2", {
      headers: {
        "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00",
      },
    });

    expect(response.status).to.equal(200);

    const data = await response.json();

    expect(data.data.id).to.equal(2);
    expect(data.data.email).to.equal("janet.weaver@reqres.in");

    const ajv = new Ajv();
    const validate = ajv.compile(getUserSchema);

    const valid = validate(data);

    expect(valid).to.be.true;
  });

  it("POST Create User", async function () {
    const payload = {
      name: "Ferdy",
      job: "QA Engineer",
    };

    const response = await fetch("https://reqres.in/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres_73cf8090ed9d410ab8e0ad831e50df00",
      },
      body: JSON.stringify(payload),
    });

    expect(response.status).to.equal(201);

    const data = await response.json();

    expect(data.name).to.equal("Ferdy");
    expect(data.job).to.equal("QA Engineer");

    const ajv = new Ajv();
    const validate = ajv.compile(createUserSchema);

    const valid = validate(data);

    expect(valid).to.be.true;
  });
});
