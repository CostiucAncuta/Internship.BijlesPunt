import bcrypt from 'bcryptjs';
import { error } from 'console';

const saltRounds = 10;

bcrypt.genSalt(saltRounds, (error, salt) => {
    if (error) {
        console.log("Error genSalt: ", error)
        return;
    }
});

const userPassword = "upassw";
bcrypt.hash(userPassword, saltRounds, (error, hash) => {
    if (error){
        console.log("Error hashing: ", error)
    }

    console.log('Password: ', userPassword)
    console.log('Hashed password:', hash)
});