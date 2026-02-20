import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useGetAllRepairs } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Phone, Calendar, IndianRupee, Wrench } from 'lucide-react';

export default function CustomerStatus() {
  const { t } = useLanguage();
  const [mobileNumber, setMobileNumber] = useState('');
  const [searchedNumber, setSearchedNumber] = useState('');
  const { data: allRepairs, isLoading } = useGetAllRepairs();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedNumber(mobileNumber);
  };

  const filteredRepairs = searchedNumber
    ? allRepairs?.filter(repair => repair.mobileNumber === searchedNumber) || []
    : [];

  const getCategoryLabel = (category: string) => {
    if (category === 'Display Repair') return t('displayRepair');
    if (category === 'Hardware') return t('hardware');
    if (category === 'Software') return t('software');
    return category;
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          {t('checkRepairStatus')}
        </h1>
        <p className="text-muted-foreground">
          {t('enterNumberPrompt')}
        </p>
      </div>

      {/* Search Form */}
      <Card className="mb-8 shadow-lg">
        <CardContent className="pt-6">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                type="tel"
                placeholder={t('mobileNumberPlaceholder')}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                maxLength={10}
                pattern="[0-9]{10}"
                required
                className="text-lg h-12"
              />
            </div>
            <Button type="submit" size="lg" disabled={isLoading} className="h-12 px-8">
              <Search className="w-5 h-5 mr-2" />
              {isLoading ? t('searching') : t('search')}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results */}
      {searchedNumber && (
        <div className="space-y-4">
          {filteredRepairs.length === 0 ? (
            <Card className="shadow-md">
              <CardContent className="py-12 text-center">
                <Phone className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg text-muted-foreground">
                  {t('noRepairsFound')}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredRepairs.map((repair) => (
              <Card key={repair.id} className="shadow-md hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-1">
                        {repair.phoneModel}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {repair.customerName}
                      </p>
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
                  <div className="flex items-start gap-2">
                    <Wrench className="w-5 h-5 text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {t('problem')}
                      </p>
                      <p className="text-base">{repair.problemDescription}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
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

                  <div className="pt-2">
                    <Badge variant="outline">
                      {getCategoryLabel(repair.category)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  );
}
