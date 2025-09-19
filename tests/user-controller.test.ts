// tests/api.spec.ts
import { test, expect } from '@playwright/test';
let baseURL: string = 'http://localhost:3000/users';

test.describe('User management API for no users', () => {
    test('all users: should return empty array when no users', async ({ request }) => {
        const response = await request.get(`${baseURL}`);
        expect(response.status()).toBe(200);
        const responseBody = await response.text()
        expect(responseBody).toBe('[]');
    });
})

test.describe('User management API for existing', () => {
    test.skip('find user: should return a user by ID', async ({ request }) => {
        const response = await request.get(`${baseURL}` + '/91');
        expect(response.status()).toBe(200);
        const responseBody = await response.json()
        expect(responseBody.id).toBe(91);
    });

    test.skip('find user: should return 404 if user not found', async ({ request }) => {
        const response = await request.get(`${baseURL}` + '/66');
        expect(response.status()).toBe(404);
        const responseBody = await response.json()
        expect(responseBody.message).toBe("User not found");
    });

    test('create user: should add a new user', async ({ request }) => {
        const response = await request.post(`${baseURL}`);
        expect(response.status()).toBe(201);
        const responseBody = await response.json()
        expect(responseBody.id).toBeDefined();
    });

    test('delete user: should delete a user by ID', async ({ request }) => {
        // create a new user
        const response = await request.post(`${baseURL}`);
        expect(response.status()).toBe(201);
        const responseBody = await response.json()
        expect(responseBody.id).toBeDefined();
        const userId =  responseBody.id
        // delete created user
        const responseDel = await request.delete(`${baseURL}` + '/' + userId);
        expect(responseDel.status()).toBe(200);
    });

    test('delete user: should return 404 if user not found', async ({ request }) => {
        // create a new user
        const response = await request.post(`${baseURL}`);
        expect(response.status()).toBe(201);
        const responseBody = await response.json()
        expect(responseBody.id).toBeDefined();
        const userId =  responseBody.id
        // delete created user
        const responseDel = await request.delete(`${baseURL}` + '/' + userId);
        expect(responseDel.status()).toBe(200);
        // try to delete this user with the same ID again
        const responseSecondDel = await request.delete(`${baseURL}` + '/' + userId);
        expect(responseSecondDel.status()).toBe(404);
    });


});
