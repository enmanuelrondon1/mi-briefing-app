// src/services/newsService.ts

import { NewsResponse } from '@/types';

const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

export const newsService = {
  async getTopHeadlines(category?: string, country: string = 'us'): Promise<NewsResponse> {
    try {
      const url = `${BASE_URL}/top-headlines?country=${country}${category ? `&category=${category}` : ''}&apiKey=${API_KEY}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Error fetching news');
      }
      
      return await response.json();
    } catch (error) {
      console.error('News API Error:', error);
      throw error;
    }
  },

  async searchNews(query: string): Promise<NewsResponse> {
    try {
      const url = `${BASE_URL}/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&apiKey=${API_KEY}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Error searching news');
      }
      
      return await response.json();
    } catch (error) {
      console.error('News API Error:', error);
      throw error;
    }
  },

  getCategories() {
    return ['general', 'business', 'technology', 'science', 'health', 'sports', 'entertainment'];
  }
};