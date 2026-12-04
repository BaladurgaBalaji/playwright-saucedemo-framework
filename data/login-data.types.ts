export interface LoginTestData{
    scenario:string;
    username:string;
    password: string;
    expectedResult: 'success' | 'failure';
}