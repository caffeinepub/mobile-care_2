import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAddRepair } from '../hooks/useQueries';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

interface AddRepairDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddRepairDialog({ open, onOpenChange }: AddRepairDialogProps) {
  const { t } = useLanguage();
  const addRepair = useAddRepair();
  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    phoneModel: '',
    problemDescription: '',
    repairDate: new Date().toISOString().split('T')[0],
    cost: '',
    category: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addRepair.mutateAsync({
        customerName: formData.customerName,
        mobileNumber: formData.mobileNumber,
        phoneModel: formData.phoneModel,
        problemDescription: formData.problemDescription,
        repairDate: formData.repairDate,
        cost: BigInt(formData.cost),
        category: formData.category,
      });
      toast.success(t('repairAdded'));
      setFormData({
        customerName: '',
        mobileNumber: '',
        phoneModel: '',
        problemDescription: '',
        repairDate: new Date().toISOString().split('T')[0],
        cost: '',
        category: '',
      });
      onOpenChange(false);
    } catch (error) {
      toast.error(t('error'));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{t('addRepair')}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">{t('customerName')}</Label>
              <Input
                id="customerName"
                placeholder={t('customerNamePlaceholder')}
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mobileNumber">{t('mobileNumber')}</Label>
              <Input
                id="mobileNumber"
                type="tel"
                placeholder={t('mobileNumberPlaceholder')}
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                maxLength={10}
                pattern="[0-9]{10}"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phoneModel">{t('phoneModelLabel')}</Label>
            <Input
              id="phoneModel"
              placeholder={t('phoneModelPlaceholder')}
              value={formData.phoneModel}
              onChange={(e) => setFormData({ ...formData, phoneModel: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="problemDescription">{t('problemDescription')}</Label>
            <Textarea
              id="problemDescription"
              placeholder={t('problemPlaceholder')}
              value={formData.problemDescription}
              onChange={(e) => setFormData({ ...formData, problemDescription: e.target.value })}
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">{t('categoryLabel')}</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder={t('selectCategory')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Display Repair">{t('displayRepair')}</SelectItem>
                  <SelectItem value="Hardware">{t('hardware')}</SelectItem>
                  <SelectItem value="Software">{t('software')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="repairDate">{t('repairDateLabel')}</Label>
              <Input
                id="repairDate"
                type="date"
                value={formData.repairDate}
                onChange={(e) => setFormData({ ...formData, repairDate: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="cost">{t('costLabel')}</Label>
            <Input
              id="cost"
              type="number"
              placeholder={t('costPlaceholder')}
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
              min="0"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" disabled={addRepair.isPending} className="flex-1">
              {addRepair.isPending ? t('submitting') : t('submit')}
            </Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t('cancel')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
