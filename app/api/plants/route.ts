import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { plants } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const allPlants = await db.select().from(plants);
    return NextResponse.json(allPlants);
  } catch (error) {
    console.error('获取植物数据出错:', error);
    return NextResponse.json({ error: '获取植物数据失败' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { plant_name, plant_description, plant_image, plant_price } = body;

    if (!plant_name || !plant_price) {
      return NextResponse.json({ error: '植物名称和价格是必填项' }, { status: 400 });
    }

    const result = await db.insert(plants).values({
      plant_name,
      plant_description,
      plant_image,
      plant_price,
    });

    return NextResponse.json({ message: '植物创建成功' }, { status: 201 });
  } catch (error) {
    console.error('创建植物出错:', error);
    return NextResponse.json({ error: '创建植物失败' }, { status: 500 });
  }
}