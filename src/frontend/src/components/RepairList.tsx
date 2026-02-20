import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useGetAllRepairs, useUpdateRepairStatus } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { CheckCircle, Clock, Phone, Calendar, IndianRupee, Search } from 'lucide-react';
import { RepairStatus } from '../backend';
import { toast } from 'sonner';

export default function RepairList() {
  const { t } = useLanguage();
  const { data: repairs = [], isLoading } = useGetAllRepairs();
  const updateStatus = useUpdateRepairStatus();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleStatusUpdate = async (repairId: bigint, currentStatus: RepairStatus) => {
    const newStatus = currentStatus === RepairStatus.pending ? RepairStatus.complete : RepairStatus.pending;
    try {
      await updateStatus.mutateAsync({ repairId, newStatus });
      toast.success(t('repairUpdated'));
    } catch (error) {
      toast.error(t('error'));
    }
  };

  const getCategoryLabel = (category: string) => {
    if (category === 'Display Repair') return t('displayRepair');
    if (category === 'Hardware') return t('hardware');
    if (category === 'Software') return t('software');
    return category;
  };

  const filteredRepairs = repairs.filter(repair => {
    const matchesCategory = categoryFilter === 'all' || repair.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || repair.status === statusFilter;
    const matchesSearch = searchQuery === '' || 
      repair.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repair.mobileNumber.includes(searchQuery) ||
      repair.phoneModel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesStatus && matchesSearch;
  });

  if (isLoading) {
    return <div className="text-center py-8">{t('searching')}</div>;
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <Card className="shadow-md">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder={t('search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder={t('filterByCategory')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('allCategories')}</SelectItem>
                <SelectItem value="Display Repair">{t('displayRepair')}</SelectItem>
                <SelectItem value="Hardware">{t('hardware')}</SelectItem>
                <SelectItem value="Software">{t('software')}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder={t('filterByStatus')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('allStatus')}</SelectItem>
                <SelectItem value="pending">{t('pending')}</SelectItem>
                <SelectItem value="complete">{t('complete')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Repair Cards */}
      {filteredRepairs.length === 0 ? (
        <Card className="shadow-md">
          <CardContent className="py-12 text-center">
            <p className="text-lg text-muted-foreground">{t('noRepairs')}</p>
            <p className="text-sm text-muted-foreground mt-2">{t('addFirstRepair')}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredRepairs.map((repair) => (
            <Card key={repair.id.toString()} className="shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-1">
                      {repair.customerName}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="w-3 h-3" />
                      {repair.mobileNumber}
                    </div>
                  </div>
                  <Badge
                    variant={repair.status === 'complete' ? 'default' : 'secondary'}
                    className={repair.status === 'complete' ? 'bg-green-500' : 'bg-yellow-500'}
                  >
                    {repair.status === 'complete' ? t('complete') : t('pending')}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('phoneModel')}</p>
                  <p className="text-base">{repair.phoneModel}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted-foreground">{t('problem')}</p>
                  <p className="text-base">{repair.problemDescription}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">{t('repairDate')}</p>
                      <p className="text-sm font-medium">{repair.repairDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">{t('cost')}</p>
                      <p className="text-sm font-medium">₹{repair.cost.toString()}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Badge variant="outline">
                    {getCategoryLabel(repair.category)}
                  </Badge>

                  <Button
                    size="sm"
                    variant={repair.status === 'complete' ? 'outline' : 'default'}
                    onClick={() => handleStatusUpdate(repair.id, repair.status)}
                    disabled={updateStatus.isPending}
                  >
                    {repair.status === 'complete' ? (
                      <>
                        <Clock className="w-4 h-4 mr-1" />
                        {t('markPending')}
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-1" />
                        {t('markComplete')}
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
