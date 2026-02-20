import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useGetAllProducts } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { IndianRupee, Package, Search } from 'lucide-react';

export default function ProductList() {
  const { t } = useLanguage();
  const { data: products = [], isLoading } = useGetAllProducts();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  if (isLoading) {
    return <div className="text-center py-8">{t('searching')}</div>;
  }

  return (
    <div className="space-y-4">
      {/* Search */}
      <Card className="shadow-md">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t('search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Product Cards */}
      {filteredProducts.length === 0 ? (
        <Card className="shadow-md">
          <CardContent className="py-12 text-center">
            <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-lg text-muted-foreground">{t('noProducts')}</p>
            <p className="text-sm text-muted-foreground mt-2">{t('addFirstProduct')}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id.toString()} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-start justify-between">
                  <span className="flex-1">{product.name}</span>
                  <Package className="w-5 h-5 text-muted-foreground shrink-0 ml-2" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{product.category}</Badge>
                  <div className="flex items-center gap-1 text-lg font-semibold">
                    <IndianRupee className="w-4 h-4" />
                    {product.price.toString()}
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{t('quantity')}</span>
                    <span className="text-base font-medium">{product.quantity.toString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
