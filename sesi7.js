import fetch from "node-fetch";
import { expect } from "chai";
import Ajv from "ajv";
const ajv = new Ajv();
import schema_user from "/Users/andrekurniawan/Documents/VS Code/sesi7/schema/reqresSchema.js";

describe("API TUGAS SESI 7", function () {
    const baseURL = "https://belajar-bareng.onrender.com";
    
    it("Login - Login Existing User", async function (){
        const newPost = {
            username: "admin",
            password: "admin"
        };

        const response = await fetch(`${baseURL}/api/login`, {
            method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify(newPost)
        });
        //validasi http status code
        expect(response.status, 'Login successful').to.equal(200);
    }),
    it ("Login - Get Data User", async function(){

        const response = await fetch(`${baseURL}/api/users`, {
            method: "GET",
                headers: {"Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzcwNjUxNzg4LCJleHAiOjE3NzA2NTUzODh9.M547biNCD9Hba39X6tMdlkg9u51IsRj2A1a7jXI0DmM"}
            });

        //validasi JSON Schema
        const data = await response.json();
        const cek = ajv.compile(schema_user);
        const hasil = cek(data)

        expect(username, "Ridhwan").to.be.true;
    })
});