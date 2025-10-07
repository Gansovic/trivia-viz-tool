import React from 'react';
import type { CategoryDistribution } from '../types/trivia.types';

interface CategoryListProps {
  categories: string[];
  selectedCategory: string | null;
  onCategorySelect: (category: string | null) => void;
  categoryDistribution: CategoryDistribution[];
}

const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  selectedCategory,
  onCategorySelect,
  categoryDistribution,
}) => {
  // Create a map for quick lookup of question counts
  const countMap = new Map(
    categoryDistribution.map((item) => [item.category, item.count])
  );

  return (
    <div className="category-list">
      {categories.map((category) => {
        const count = countMap.get(category) || 0;
        const isSelected = selectedCategory === category;

        return (
          <div
            key={category}
            className={`category-item ${isSelected ? 'selected' : ''}`}
            onClick={() =>
              onCategorySelect(isSelected ? null : category)
            }
          >
            <div className="category-name">{category}</div>
            <div className="category-count">{count} questions</div>
          </div>
        );
      })}
    </div>
  );
};

export default CategoryList;
