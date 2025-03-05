import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const SECRET_KEY = process.env.JWT_SECRET;

if (!SECRET_KEY) {
    throw new Error('Missing JWT_SECRET')
}

export const generateToken = (payload: object) => {
    return jwt.sign(payload, SECRET_KEY);
};

export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        console.log(error);
        return null;
    }
}
