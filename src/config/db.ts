// ตัวเเปลคำสั่งต่างเป็น SQL 
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { requestContext } from '../requestContext.js';

// สร้างตัวกลางเชื่อมต่อสำหรับฐานข้อมูล MariaDB / MySQL prismaMariaDb จะแกะข้อความ DATABASE_URL นั้นออกมาแยกเก็บเป็นค่าตั้งค่าภายในของมันเอง
const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
// ต้องส่ง adapter เข้าไปเพื่อให้ PrismaClient มีช่องทางส่งคำสั่ง SQL ที่แปลเสร็จแล้ววิ่งออกไปถึงตัวฐานข้อมูล MySQl จริงๆ
const prisma = new PrismaClient({
  adapter,
  log: [{ emit: 'event', level: 'query' }],
});

prisma.$on('query', (e) => {
  if (['BEGIN', 'COMMIT', 'ROLLBACK'].includes(e.query.trim().toUpperCase())) return;

  const ctx = requestContext.getStore();
  if (!ctx) return; // query นอก request (เช่น seed script) จะไม่ถูกแสดง

  ctx.queries.push({ query: e.query, params: e.params, duration: Number(e.duration) });
});  


export default prisma;