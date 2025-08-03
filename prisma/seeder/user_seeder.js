import prisma from "../prisma.js";
import bcrypt from "bcryptjs";

const hashPassword = async (password) => {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
};

const UserSeed = async () => {
    try {
        console.log("Seeding database...");

        // Use findFirst instead of findUnique
        const superAdminRole = await prisma.role.findFirst({
            where: { name: "Super Admin" },
        });

        if (!superAdminRole) {
            throw new Error("Role 'Super Admin' not found in roles table.");
        }

        const email = "admin@example.com";
        const hashedPassword = await hashPassword("12345678");

        await prisma.user.upsert({
            where: { email },
            update: {},
            create: {
                name: "Super Admin",
                email,
                password: hashedPassword,
                mobile: "1234567890",
                role_id: superAdminRole.id,
                status: 1,
            },
        });

        console.log("Seeding completed.");
    } catch (error) {
        console.error("Error seeding database:", error);
    } finally {
        await prisma.$disconnect();
    }
};

export default UserSeed;
