import {APIRequestContext} from '@playwright/test';
import {CreateUserApi} from './models/createUserRequest';

export default class UserAPI
{
    constructor(private request: APIRequestContext) {}

    async createUser(userData: CreateUserApi)
    {
        const response = await this.request.post('https://staging-rpc-api-824772294646.europe-west2.run.app/patients', {
            data: userData
        });
        return response;
    }
}