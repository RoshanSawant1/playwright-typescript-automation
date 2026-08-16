import {test, expect} from "@playwright/test";
import LoginAPI from "../../api/login";
import testdata from "../../Test-Data/registerUser.json";

test('Login API test', async ({request}) => {
    const login = new LoginAPI(request);
    const response = await login.loginAPI(`${testdata.email}${"@gmail.com"}`, testdata.password);
    console.log(await response.json());
    expect(response.status()).toBe(201);
    expect(await response.json()).toHaveProperty('access_token');
    expect(await response.json()).toHaveProperty('refresh_token');
    expect((await response.json()).message).toBe('Login successful');
    console.log("user id is "+(await response.json()).user.id);
})  