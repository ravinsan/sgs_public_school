import RoleSeed from "./seeder/role_seeder.js";
import UserSeed from "./seeder/user_seeder.js";

const main = async () => {
    await RoleSeed();   
    await UserSeed();   
};

main();
