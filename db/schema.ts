import { mysqlTable, int, varchar, text, decimal } from 'drizzle-orm/mysql-core';

export const plants = mysqlTable('plants', {
  plant_id: int('plant_id').primaryKey().autoincrement(),
  plant_name: varchar('plant_name', { length: 255 }).notNull(),
  plant_description: text('plant_description'),
  plant_image: varchar('plant_image', { length: 500 }),
  plant_price: decimal('plant_price', { precision: 10, scale: 2 }).notNull(),
});