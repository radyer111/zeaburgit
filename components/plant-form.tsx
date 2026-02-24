'use client'

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

interface Plant {
  plant_id: number;
  plant_name: string;
  plant_description: string;
  plant_image: string;
  plant_price: string;
}

interface PlantFormProps {
  plant?: Plant;
  onSave: (plant: Omit<Plant, 'plant_id'>) => void;
  onCancel: () => void;
}

export function PlantForm({ plant, onSave, onCancel }: PlantFormProps) {
  const [formData, setFormData] = useState<Omit<Plant, 'plant_id'>>({
    plant_name: plant?.plant_name || '',
    plant_description: plant?.plant_description || '',
    plant_image: plant?.plant_image || '',
    plant_price: plant?.plant_price || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="plant_name" className="block text-sm font-medium text-gray-700 mb-1">
          植物名称 *
        </label>
        <Input
          id="plant_name"
          name="plant_name"
          value={formData.plant_name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="plant_description" className="block text-sm font-medium text-gray-700 mb-1">
          植物描述
        </label>
        <Textarea
          id="plant_description"
          name="plant_description"
          value={formData.plant_description}
          onChange={handleChange}
          rows={3}
        />
      </div>

      <div>
        <label htmlFor="plant_image" className="block text-sm font-medium text-gray-700 mb-1">
          图片链接
        </label>
        <Input
          id="plant_image"
          name="plant_image"
          type="url"
          value={formData.plant_image}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="plant_price" className="block text-sm font-medium text-gray-700 mb-1">
          价格 *
        </label>
        <Input
          id="plant_price"
          name="plant_price"
          type="number"
          step="0.01"
          value={formData.plant_price}
          onChange={handleChange}
          required
        />
      </div>

      <div className="flex space-x-2">
        <Button type="submit">
          {plant ? '更新' : '创建'}植物
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          取消
        </Button>
      </div>
    </form>
  );
}