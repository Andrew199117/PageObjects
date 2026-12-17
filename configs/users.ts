import dotenv from 'dotenv';
dotenv.config(); 
export const users = {
    standard: {
        username: 'standart_user',
        password: process.env.STANDART_USER_PASSWORD!
    }
}