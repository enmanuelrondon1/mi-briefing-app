'use client';

import { NewsArticle } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  const imageUrl = article.urlToImage || '/placeholder-news.jpg';
  
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder-news.jpg';
          }}
        />
        <Badge className="absolute top-2 right-2 bg-black/70 text-white">
          {article.source.name}
        </Badge>
      </div>
      
      <CardHeader>
        <CardTitle className="line-clamp-2 text-lg">
          {article.title}
        </CardTitle>
        <CardDescription className="flex items-center gap-2">
          <Calendar className="h-3 w-3" />
          {format(new Date(article.publishedAt), 'PPp', { locale: es })}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
          {article.description}
        </p>
        
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
        >
          Leer más <ExternalLink className="h-4 w-4" />
        </a>
      </CardContent>
    </Card>
  );
}