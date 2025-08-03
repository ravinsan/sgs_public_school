import prisma from "../prisma.js";

const RoleSeed = async () => {
    try {
        console.log("Seeding roles...");

        const roles = [
            { name: "Super Admin", status: 1 },
            { name: "Admin", status: 1 },
            { name: "Teacher", status: 1 },
            { name: "Parents", status: 1 },
            { name: "Student", status: 1 },
        ];

        for (const role of roles) {
            const existingRole = await prisma.role.findFirst({
                where: { name: role.name }
            });

            if (!existingRole) {
                await prisma.role.create({ data: role });
            } else {
                console.log(`Role "${role.name}" already exists. Skipping...`);
            }
        }

        console.log("Seeding completed.");
    } catch (error) {
        console.error("Error seeding database:", error);
    } finally {
        await prisma.$disconnect();
    }
};

export default RoleSeed;
