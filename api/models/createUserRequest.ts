export interface CreateUserApi {
    title: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phoneNumber: string;
    dateOfBirth: string;
    gender: string;
    sex: string;
    clinicMembership: {
        clinicId: number;
        status: string;
    };
    commsPreferences: {
        email: boolean;
        pushNotifications: boolean;
        marketingOptIn: boolean;
    };
}