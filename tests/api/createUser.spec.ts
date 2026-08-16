import {test, expect} from "@playwright/test";
import UserAPI from "../../api/createUser";
import {CreateUserApi} from "../../api/models/createUserRequest";
import testdata from "../../Test-Data/registerUser.json";

test('Create user API test', async ({request}) => {
    const userAPI = new UserAPI(request);
    const userData: CreateUserApi = {
        title: testdata.title,
        firstName: testdata.legalFirstName,
        lastName: testdata.legalLastName,
        email: `${testdata.email}${Date.now()}@gmail.com`,
        password: testdata.password,
        phoneNumber: testdata.phoneNumber,
        dateOfBirth: testdata.dateOfBirth,
        gender: testdata.sexAtBirth.toUpperCase(),
        sex: testdata.sexAtBirth.toUpperCase(),
        clinicMembership: {
            clinicId: 7,
            status: 'PENDING'
        },
        commsPreferences: {
            email: true,
            pushNotifications: true,
            marketingOptIn: true
        }
    }
    const response = await userAPI.createUser(userData);
    const responseBody = await response.json();
    console.log('Response:', responseBody);
    expect(response.status()).toBe(201);
});