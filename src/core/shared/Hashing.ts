import bcrypt from 'bcryptjs';
require('dotenv').config()

class Hash{
    
    /**
     * Takes password from data, and 
     * generates salt and hash for it.
     * Returns hashed password
     * @param data The Data of User/Player.
     */
    public async hashingPassword(data: any){
        const saltRounds = Number (process.env.SALT_ROUNDS)
        const salt = await bcrypt.genSalt(saltRounds);
        const hash = bcrypt.hashSync(data.password, salt);

        data.password = hash;

        return data;
    };
    
    
};

export default new Hash();