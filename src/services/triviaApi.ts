import axios from 'axios';
import type {
  TriviaResponse,
  CategoryResponse,
  TriviaQuestion,
  Category,
} from '../types/trivia.types';

const BASE_URL = 'https://opentdb.com';
const API_DELAY = 5000; // 5 seconds between requests to respect rate limiting

// Helper function to delay execution
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Fetch all available categories with caching
export const fetchCategories = async (): Promise<Category[]> => {
  // Check cache first
  const cacheKey = 'trivia_categories';
  const cacheTimeKey = 'trivia_categories_time';
  const cacheTime = localStorage.getItem(cacheTimeKey);
  const cachedData = localStorage.getItem(cacheKey);

  // Use cache if it's less than 24 hours old
  if (cachedData && cacheTime) {
    const age = Date.now() - parseInt(cacheTime);
    if (age < 86400000) { // 24 hours
      console.log('Using cached categories data');
      return JSON.parse(cachedData);
    }
  }

  try {
    const response = await axios.get<CategoryResponse>(
      `${BASE_URL}/api_category.php`
    );
    const categories = response.data.trivia_categories;

    // Cache the results
    localStorage.setItem(cacheKey, JSON.stringify(categories));
    localStorage.setItem(cacheTimeKey, Date.now().toString());

    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// Fetch questions from the API
export const fetchQuestions = async (
  amount: number = 50,
  category?: number,
  difficulty?: string
): Promise<TriviaQuestion[]> => {
  try {
    let url = `${BASE_URL}/api.php?amount=${amount}`;
    if (category) url += `&category=${category}`;
    if (difficulty) url += `&difficulty=${difficulty}`;

    const response = await axios.get<TriviaResponse>(url);

    if (response.data.response_code === 0) {
      return response.data.results;
    } else {
      console.error('API returned error code:', response.data.response_code);
      return [];
    }
  } catch (error) {
    console.error('Error fetching questions:', error);
    throw error;
  }
};

// Fetch 50 questions with caching - simple single API call
export const fetchMultipleQuestions = async (): Promise<TriviaQuestion[]> => {
  // Check cache first
  const cacheKey = 'trivia_questions';
  const cacheTimeKey = 'trivia_questions_time';
  const cacheTime = localStorage.getItem(cacheTimeKey);
  const cachedData = localStorage.getItem(cacheKey);

  // Use cache if it's less than 1 hour old
  if (cachedData && cacheTime) {
    const age = Date.now() - parseInt(cacheTime);
    if (age < 3600000) { // 1 hour
      console.log('Using cached trivia data');
      return JSON.parse(cachedData);
    }
  }

  // Make a single API call for 50 questions
  const questions = await fetchQuestions(50);

  // Cache the results
  if (questions.length > 0) {
    localStorage.setItem(cacheKey, JSON.stringify(questions));
    localStorage.setItem(cacheTimeKey, Date.now().toString());
  }

  return questions;
};

// Decode HTML entities in questions
export const decodeHtml = (html: string): string => {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
};
