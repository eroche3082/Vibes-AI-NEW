import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  category: string;
  inventory: number | null;
  isActive: boolean;
}

interface ProductCardProps {
  product: Product;
  onPurchase: (product: Product) => void;
}

export function ProductCard({ product, onPurchase }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price / 100);
  };

  const isOutOfStock = product.inventory !== null && product.inventory <= 0;

  return (
    <Card className="w-full overflow-hidden">
      {product.imageUrl && (
        <div className="relative h-40 overflow-hidden">
          <img 
            src={product.imageUrl} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <Badge 
            className="absolute top-2 right-2" 
            variant={product.category === 'vip-package' ? 'default' : 'secondary'}
          >
            {product.category}
          </Badge>
        </div>
      )}
      
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
        {product.description && (
          <CardDescription>{product.description}</CardDescription>
        )}
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold">{formatPrice(product.price)}</div>
          {product.inventory !== null && (
            <div className="text-sm text-muted-foreground">
              {isOutOfStock 
                ? 'Out of stock' 
                : `${product.inventory} available`}
            </div>
          )}
        </div>
      </CardContent>
      
      <CardFooter>
        <Button 
          onClick={() => onPurchase(product)} 
          className="w-full"
          disabled={isOutOfStock || !product.isActive}
        >
          {isOutOfStock ? 'Out of Stock' : 'Purchase'}
        </Button>
      </CardFooter>
    </Card>
  );
}

interface ProductListProps {
  products: Product[];
  onPurchase: (product: Product) => void;
}

export function ProductList({ products, onPurchase }: ProductListProps) {
  if (!products.length) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        No products available.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onPurchase={onPurchase} 
        />
      ))}
    </div>
  );
}