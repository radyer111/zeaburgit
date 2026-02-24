import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { plants } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const plantId = parseInt(id);
    const plant = await db.select().from(plants).where(eq(plants.plant_id, plantId));
    
    if (plant.length === 0) {
      return NextResponse.json({ error: '植物未找到' }, { status: 404 });
    }
    
    return NextResponse.json(plant[0]);
  } catch (error) {
    console.error('获取植物数据出错:', error);
    return NextResponse.json({ error: '获取植物数据失败' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const plantId = parseInt(id);
    const body = await request.json();
    const { plant_name, plant_description, plant_image, plant_price } = body;

    if (!plant_name || !plant_price) {
      return NextResponse.json({ error: '植物名称和价格是必填项' }, { status: 400 });
    }

    await db.update(plants)
      .set({
        plant_name,
        plant_description,
        plant_image,
        plant_price,
      })
      .where(eq(plants.plant_id, plantId));

    return NextResponse.json({ message: '植物更新成功' });
  } catch (error) {
    console.error('更新植物出错:', error);
    return NextResponse.json({ error: '更新植物失败' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const plantId = parseInt(id);
    
    await db.delete(plants).where(eq(plants.plant_id, plantId));
    
    return NextResponse.json({ message: '植物删除成功' });
  } catch (error) {
    console.error('删除植物出错:', error);
    return NextResponse.json({ error: '删除植物失败' }, { status: 500 });
  }
}