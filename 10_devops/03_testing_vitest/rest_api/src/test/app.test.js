import { describe, expect, it } from "bun:test";
import request from "supertest";
import app from "../app";

//describe("GET/", () => {
it("Wir erwarten als Ausgabe All users", async () => {
  const res = await request(app).get("/");

  // Prüfe den Status
  expect(res.status).toBe(200);

  //Prüfe die Ausgabe
  expect(res.body).toBe("All users");
});
//});

describe("GET/:id", () => {
  it("Wir erwarten ein User Als Response: Jana", async () => {
    const res = await request(app).get("/1");

    // Prüfe den Status
    expect(res.status).toBe(200);

    //Prüfe die Ausgabe
    expect(res.body).toEqual({ id: 1, name: "Jana" });
  });

  it("Wir prüfen, ob der User existiert,. sonst wird 404 zurückgegeben", async () => {
    const res = await request(app).get("/99");

    // Prüfe den Status
    expect(res.status).toBe(404);

    //Prüfe die Ausgabe
    expect(res.body.msg).toBe("User nicht gefunden");
  });
});

describe("POST/", () => {
  it("Wir erwarten eine neuen User", async () => {
    const newUser = { name: "Tobby" };
    const res = await request(app).post("/").send(newUser);

    // Prüfe den Status
    expect(res.status).toBe(201);

    //Prüfe die Ausgabe User
    expect(res.body.name).toBe("Tobby");
    //Prüfe die Ausgabe
    expect(res.body).toHaveProperty("id");
  });
});
