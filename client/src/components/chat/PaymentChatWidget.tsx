import React, { useState, useEffect } from 'react';
import { InChatPayment } from '../payment/InChatPayment';
import { ProductCard, ProductList } from '../payment/ProductCard';
import { getProducts } from '@/lib/paymentService';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Loader2, X } from 'lucide-react';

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

interface PaymentProps {
  userId: number;
  onClose: () => void;
  onPaymentComplete: (message: string) => void;
}

export function PaymentChatWidget({ userId, onClose, onPaymentComplete }: PaymentProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [paymentMode, setPaymentMode] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data.filter(product => product.isActive));
      } catch (err: any) {
        setError(err.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handlePurchase = (product: Product) => {
    setSelectedProduct(product);
    setPaymentMode(true);
  };

  const handlePaymentCancel = () => {
    setSelectedProduct(null);
    setPaymentMode(false);
  };

  const handlePaymentSuccess = () => {
    const product = selectedProduct;
    if (product) {
      onPaymentComplete(`Payment successful! Thank you for purchasing ${product.name} for $${(product.price / 100).toFixed(2)}.`);
    } else {
      onPaymentComplete('Payment successful! Thank you for your purchase.');
    }
    setSelectedProduct(null);
    setPaymentMode(false);
    onClose();
  };

  // Show loading state
  if (loading) {
    return (
      <Card className="p-6 w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">VibraShop</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex justify-center items-center h-40">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <span className="ml-2">Loading products...</span>
        </div>
      </Card>
    );
  }

  // Show error state
  if (error) {
    return (
      <Card className="p-6 w-full">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">VibraShop</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="text-center p-4">
          <p className="text-red-500 mb-2">Error loading products</p>
          <p className="text-sm text-muted-foreground">{error}</p>
          <Button
            variant="outline"
            onClick={onClose}
            className="mt-4"
          >
            Close
          </Button>
        </div>
      </Card>
    );
  }

  // Show payment processing UI
  if (paymentMode && selectedProduct) {
    return (
      <Card className="p-6 w-full max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Complete Your Purchase</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePaymentCancel}
            className="rounded-full h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <InChatPayment
          userId={userId}
          amount={selectedProduct.price}
          description={`Purchase of ${selectedProduct.name}: ${selectedProduct.description || 'No description available'}`}
          metadata={{
            productId: selectedProduct.id,
            productName: selectedProduct.name,
            category: selectedProduct.category
          }}
          onSuccess={handlePaymentSuccess}
          onCancel={handlePaymentCancel}
        />
      </Card>
    );
  }

  // Show product list
  return (
    <Card className="p-6 w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">VibraShop</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="rounded-full h-8 w-8"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      
      {products.length === 0 ? (
        <div className="text-center p-4">
          <p className="text-muted-foreground">No products available at this time.</p>
        </div>
      ) : (
        <ProductList products={products} onPurchase={handlePurchase} />
      )}
    </Card>
  );
}