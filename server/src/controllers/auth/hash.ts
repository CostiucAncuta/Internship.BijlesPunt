import bcrypt from 'bcryptjs';

const saltRounds = 10;

bcrypt.genSalt(saltRounds, (error, salt) => {
    if (error) {
        console.log("Error genSalt: ", error)
        return;
    }
});

const userPassword = ""; //TODO: Write your password here
bcrypt.hash(userPassword, saltRounds, (error, hash) => {
    if (error){
        console.log("Error hashing: ", error)
    }

    console.log('Password: ', userPassword)
    console.log('Hashed password:', hash)
    console.log ('Copy the hashed password in the db.')
});