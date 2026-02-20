import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useGetAllRepairs, useGetAllProducts } from '../hooks/useQueries';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Wrench, Package, CheckCircle, Clock } from 'lucide-react';
import RepairList from '../components/RepairList';
import ProductList from '../components/ProductList';
import AddRepairDialog from '../components/AddRepairDialog';
import AddProductDialog from '../components/AddProductDialog';

export default function OwnerDashboard() {
  const { t } = useLanguage();
  const { data: repairs = [] } = useGetAllRepairs();
  const { data: products = [] } = useGetAllProducts();
  const [showAddRepair, setShowAddRepair] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);

  const pendingRepairs = repairs.filter(r => r.status === 'pending').length;
  const completedRepairs = repairs.filter(r => r.status === 'complete').length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          {t('ownerDashboard')}
        </h1>
        <p className="text-muted-foreground">
          Manage repairs and products
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('totalRepairs')}
            </CardTitle>
            <Wrench className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{repairs.length}</div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('pendingRepairs')}
            </CardTitle>
            <Clock className="w-4 h-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">{pendingRepairs}</div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('completedRepairs')}
            </CardTitle>
            <CheckCircle className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{completedRepairs}</div>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('totalProducts')}
            </CardTitle>
            <Package className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{products.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Repairs and Products */}
      <Tabs defaultValue="repairs" className="space-y-4">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="repairs">{t('repairs')}</TabsTrigger>
          <TabsTrigger value="products">{t('products')}</TabsTrigger>
        </TabsList>

        <TabsContent value="repairs" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">{t('repairs')}</h2>
            <Button onClick={() => setShowAddRepair(true)}>
              <Plus className="w-4 h-4 mr-2" />
              {t('addRepair')}
            </Button>
          </div>
          <RepairList />
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">{t('products')}</h2>
            <Button onClick={() => setShowAddProduct(true)}>
              <Plus className="w-4 h-4 mr-2" />
              {t('addProduct')}
            </Button>
          </div>
          <ProductList />
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <AddRepairDialog open={showAddRepair} onOpenChange={setShowAddRepair} />
      <AddProductDialog open={showAddProduct} onOpenChange={setShowAddProduct} />
    </div>
  );
}
