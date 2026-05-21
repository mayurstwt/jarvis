const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://postgres:postgres@localhost:5432/jarvis"
    }
  }
});

async function test() {
  try {
    const user = await prisma.user.findFirst();
    console.log('User found:', user);
    console.log('Connection successful');
  } catch (e) {
    console.error('Signup Test Failed:', e);
  } finally {
    await prisma.$disconnect();
  }
}

test();
