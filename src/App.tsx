import { useState, useEffect, useMemo } from 'react';
import type {
  TriviaQuestion,
  CategoryDistribution,
  DifficultyDistribution,
} from './types/trivia.types';
import {
  fetchMultipleQuestions,
} from './services/triviaApi';
import CategoryList from './components/CategoryList';
import CategoryDistributionChart from './components/CategoryDistributionChart';
import DifficultyDistributionChart from './components/DifficultyDistributionChart';
import FilterPanel from './components/FilterPanel';
import './App.css';

function App() {
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async (retryCount = 0) => {
      try {
        setLoading(true);
        setError(null);

        // Fetch questions only - categories will be extracted from them
        const questionsData = await fetchMultipleQuestions();

        setQuestions(questionsData);
        setLoading(false);
      } catch (err) {
        // Retry once after 6 seconds if rate limited
        if (retryCount === 0) {
          console.log('Rate limited, retrying in 6 seconds...');
          setTimeout(() => {
            fetchData(1);
          }, 6000);
        } else {
          setError('Failed to fetch trivia data. Please try again later.');
          console.error(err);
          setLoading(false);
        }
      }
    };

    fetchData();
  }, []);

  // Filter questions based on selected category
  const filteredQuestions = useMemo(() => {
    if (!selectedCategory) return questions;
    return questions.filter((q) => q.category === selectedCategory);
  }, [questions, selectedCategory]);

  // Calculate category distribution
  const categoryDistribution = useMemo((): CategoryDistribution[] => {
    const distribution = new Map<string, number>();

    filteredQuestions.forEach((q) => {
      const count = distribution.get(q.category) || 0;
      distribution.set(q.category, count + 1);
    });

    return Array.from(distribution.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);
  }, [filteredQuestions]);

  // Calculate difficulty distribution
  const difficultyDistribution = useMemo((): DifficultyDistribution[] => {
    const distribution = new Map<string, number>();

    filteredQuestions.forEach((q) => {
      const count = distribution.get(q.difficulty) || 0;
      distribution.set(q.difficulty, count + 1);
    });

    return ['easy', 'medium', 'hard'].map((difficulty) => ({
      difficulty: difficulty.charAt(0).toUpperCase() + difficulty.slice(1),
      count: distribution.get(difficulty) || 0,
    }));
  }, [filteredQuestions]);

  // Get unique categories from questions
  const questionCategories = useMemo(() => {
    const uniqueCategories = new Set(questions.map((q) => q.category));
    return Array.from(uniqueCategories).sort();
  }, [questions]);

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
  };

  if (loading) {
    return (
      <div className="app loading">
        <div className="loading-spinner"></div>
        <p>Loading trivia data...</p>
      </div>
    );
  }

  const handleRetry = () => {
    // Clear cache and retry
    localStorage.clear();
    window.location.reload();
  };

  if (error) {
    return (
      <div className="app error">
        <h2>Error Loading Data</h2>
        <p>{error}</p>
        <button className="retry-button" onClick={handleRetry}>
          Clear Cache & Retry
        </button>
        <p className="error-hint">
          Note: The API may be rate-limited. Wait a few seconds before retrying.
        </p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Trivia Visualization Tool</h1>
        <p className="subtitle">
          Explore {questions.length} questions from Open Trivia Database
        </p>
      </header>

      <FilterPanel
        categories={questionCategories}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
        totalQuestions={questions.length}
        filteredQuestions={filteredQuestions.length}
      />

      <div className="dashboard">
        <div className="chart-section">
          <h2>Category Distribution</h2>
          <CategoryDistributionChart data={categoryDistribution} />
        </div>

        <div className="chart-section">
          <h2>Difficulty Distribution</h2>
          <DifficultyDistributionChart data={difficultyDistribution} />
        </div>

        <div className="category-list-section">
          <h2>Categories</h2>
          <CategoryList
            categories={questionCategories}
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategorySelect}
            categoryDistribution={categoryDistribution}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
