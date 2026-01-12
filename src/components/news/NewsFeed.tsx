'use client';

import { useState, useEffect } from 'react';
import { NewsArticle } from '@/types';
import { newsService } from '@/services/newsService';
import { NewsCard } from './NewsCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';

export function NewsFeed() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('general');
  
  const categories = newsService.getCategories();

  useEffect(() => {
    loadNews(selectedCategory);
  }, [selectedCategory]);

  const loadNews = async (category: string) => {
    setLoading(true);
    try {
      const response = await newsService.getTopHeadlines(category);
      setArticles(response.articles.slice(0, 9)); // Limitar a 9 artículos
    } catch (error) {
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Tu Briefing Diario</h2>
        <p className="text-muted-foreground">
          Mantente informado con las últimas noticias
        </p>
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto">
          {categories.map((category) => (
            <TabsTrigger key={category} value={category} className="capitalize">
              {category === 'general' ? 'General' :
               category === 'business' ? 'Negocios' :
               category === 'technology' ? 'Tecnología' :
               category === 'science' ? 'Ciencia' :
               category === 'health' ? 'Salud' :
               category === 'sports' ? 'Deportes' :
               'Entretenimiento'}
            </TabsTrigger>
          ))}
        </TabsList>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <TabsContent value={selectedCategory} className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article, index) => (
                <NewsCard key={`${article.url}-${index}`} article={article} />
              ))}
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}