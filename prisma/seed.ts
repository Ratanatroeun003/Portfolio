// import { PrismaClient } from '@prisma/client';
// import bcrypt from 'bcryptjs';

// const prisma = new PrismaClient();

// async function main() {
//     const hashedPassword = await bcrypt.hash('12345678', 12);

//     const user = await prisma.user.upsert({
//         where: {
//             email: 'test@example.com',
//         },
//         update: {
//             password: hashedPassword,
//         },
//         create: {
//             name: 'Test User',
//             email: 'test@example.com',
//             password: hashedPassword,

//         },
//     });

//     console.log('Test user created:', user.email);
// }
// main()
//     .catch((error) => {
//         console.error(error);
//         process.exit(1);
//     })
//     .finally(async () => {
//         await prisma.$disconnect();
//     });