import {APIRequestContext} from '@playwright/test';

export default class LoginAPI
{
    constructor(private request: APIRequestContext) {}
    async loginAPI(email: string, password: string)
    {
        const response = await this.request.post('https://staging-rpc-api-824772294646.europe-west2.run.app/auth/login', {
            data: {
                email: email,
                password: password,
                timezone: 'Asia/Calcutta',
                platform: 'PATIENT',
                scope: {
                    type: 'CLINIC',
                    variant: 'SCRIPT_ASSIST'
                }
            }
        });
        return response;
    }
}