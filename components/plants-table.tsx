'use client'

import { Button } from '@/components/ui/button';
import { Edit, Trash2, Eye } from 'lucide-react';

interface Plant {
  plant_id: number;
  plant_name: string;
  plant_description: string;
  plant_image: string;
  plant_price: string;
}

interface PlantsTableProps {
  plants: Plant[];
  onEdit: (plant: Plant) => void;
  onDelete: (id: number) => void;
}

export function PlantsTable({ plants, onEdit, onDelete }: PlantsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              编号
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              图片
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              名称
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              描述
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              价格
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              操作
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {plants.map((plant) => (
            <tr key={plant.plant_id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {plant.plant_id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {plant.plant_image ? (
                  <img
                    src={plant.plant_image}
                    alt={plant.plant_name}
                    className="h-12 w-12 object-cover rounded"
                  />
                ) : (
                  <div className="h-12 w-12 bg-gray-200 rounded flex items-center justify-center">
                    <Eye className="h-6 w-6 text-gray-400" />
                  </div>
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {plant.plant_name}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                {plant.plant_description || '暂无描述'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ¥{plant.plant_price}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEdit(plant)}
                  title="编辑"
                >
                  <Edit className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => onDelete(plant.plant_id)}
                  title="删除"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {plants.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          暂无植物数据，创建您的第一个植物吧！
        </div>
      )}
    </div>
  );
}