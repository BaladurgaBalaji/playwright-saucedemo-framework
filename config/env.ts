/* type Environment = 'DEV' | 'QA' | 'PROD';

const environments : Record<Environment, string> = {
    DEV : 'https://www.saucedemo.com',
    QA : 'https://www.saucedemo.com',
    PROD: 'https://www.saucedemo.com'
};

const selectedEnvironment = (process.env.Env || 'QA').toUpperCase() as Environment;

if(!environments[selectedEnvironment]){
    throw new Error(`Invalid Environment: $(selectedEnvironment)`);
}

export const baseURL = environments[selectedEnvironment];

console.log(`Running tests in ${selectedEnvironment} environment`),

  */

import dotenv from 'dotenv';

dotenv.config();

const selectedEnvironment =(process.env.Env || 'QA').toUpperCase();

const prefix = selectedEnvironment;

export const envConfig ={
    baseURL : process.env[`${prefix}_BASE_URL`],
    username: process.env[`${prefix}_USERNAME`],
    password: process.env[`${prefix}_PASSWORD`]
};

if(!envConfig.baseURL || !envConfig.username || !envConfig.password){
    throw new Error(`Missing configuration for ${selectedEnvironment}`);
}

console.log(`Running tests in ${selectedEnvironment} environment`);


