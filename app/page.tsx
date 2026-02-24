'use client'

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PlantForm } from '@/components/plant-form';
import { PlantsTable } from '@/components/plants-table';
import { Plus } from 'lucide-react';

interface Plant {
  plant_id: number;
  plant_name: string;
  plant_description: string;
  plant_image: string;
  plant_price: string;
}

export default function Home() {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPlant, setEditingPlant] = useState<Plant | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const fetchPlants = async () => {
    try {
      const response = await fetch('/api/plants');
      if (response.ok) {
        const data = await response.json();
        setPlants(data);
      }
    } catch (error) {
      console.error('获取植物数据出错:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlants();
  }, []);

  const handleSave = async (plantData: Omit<Plant, 'plant_id'>) => {
    try {
      if (editingPlant) {
        const response = await fetch(`/api/plants/${editingPlant.plant_id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(plantData),
        });
        
        if (response.ok) {
          await fetchPlants();
          setEditingPlant(undefined);
          setIsFormOpen(false);
        }
      } else {
        const response = await fetch('/api/plants', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(plantData),
        });
        
        if (response.ok) {
          await fetchPlants();
          setIsFormOpen(false);
        }
      }
    } catch (error) {
      console.error('保存植物数据出错:', error);
    }
  };

  const handleEdit = (plant: Plant) => {
    setEditingPlant(plant);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('确定要删除这个植物吗？')) {
      try {
        const response = await fetch(`/api/plants/${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          await fetchPlants();
        }
      } catch (error) {
        console.error('删除植物出错:', error);
      }
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingPlant(undefined);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-2xl font-semibold text-gray-900">植物管理</h1>
            <p className="mt-2 text-sm text-gray-700">
              管理您的植物库存，支持完整的增删改查操作。
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <Button
              onClick={() => setIsFormOpen(true)}
              className="flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              添加植物
            </Button>
          </div>
        </div>

        {isFormOpen && (
          <div className="mt-8 bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
              {editingPlant ? '编辑植物' : '添加新植物'}
            </h2>
            <PlantForm
              plant={editingPlant}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          </div>
        )}

        <div className="mt-8 bg-white shadow rounded-lg">
          <PlantsTable
            plants={plants}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}