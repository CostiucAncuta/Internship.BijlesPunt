import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const SECRET_KEY = process.env.JWT_SECRET;
const REFRESH_KEY = process.env.REFRESH_SECRET;

if (!SECRET_KEY || !REFRESH_KEY) {
    throw new Error('Missing keys.')
}

export const generateToken = (payload: object) => {
    return jwt.sign(payload, SECRET_KEY, { expiresIn: '15m' });
};

export const generateRefreshToken = (refreshPayload: object) => {
    return jwt.sign(refreshPayload, REFRESH_KEY, { expiresIn: "7d" });
};

export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (error) {
        console.log(error);
        return null;
    }
}

export const verifyRefreshToken = (token: string) => {
    try {
        return jwt.verify(token, REFRESH_KEY);
    } catch (error) {
        console.log(error);
        return null;
    }
}
