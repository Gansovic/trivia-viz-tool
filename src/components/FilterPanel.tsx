import React from 'react';

interface FilterPanelProps {
  categories: string[];
  selectedCategory: string | null;
  onCategorySelect: (category: string | null) => void;
  totalQuestions: number;
  filteredQuestions: number;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  categories,
  selectedCategory,
  onCategorySelect,
  totalQuestions,
  filteredQuestions,
}) => {
  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filter by Category</h3>
        <div className="question-count">
          Showing {filteredQuestions} of {totalQuestions} questions
        </div>
      </div>

      <div className="filter-controls">
        <select
          className="category-select"
          value={selectedCategory || ''}
          onChange={(e) =>
            onCategorySelect(e.target.value || null)
          }
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {selectedCategory && (
          <button
            className="reset-button"
            onClick={() => onCategorySelect(null)}
          >
            Reset Filter
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterPanel;
