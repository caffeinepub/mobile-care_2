import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Repair, Product, RepairStatus } from '../backend';

export function useGetAllRepairs() {
  const { actor, isFetching } = useActor();

  return useQuery<Repair[]>({
    queryKey: ['repairs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRepairs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddRepair() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      customerName: string;
      mobileNumber: string;
      phoneModel: string;
      problemDescription: string;
      repairDate: string;
      cost: bigint;
      category: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addRepair(
        data.customerName,
        data.mobileNumber,
        data.phoneModel,
        data.problemDescription,
        data.repairDate,
        data.cost,
        data.category
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['repairs'] });
    },
  });
}

export function useUpdateRepairStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { repairId: bigint; newStatus: RepairStatus }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateRepairStatus(data.repairId, data.newStatus);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['repairs'] });
    },
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      category: string;
      price: bigint;
      quantity: bigint;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addProduct(data.name, data.category, data.price, data.quantity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProductQuantity() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { productId: bigint; newQuantity: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateProductQuantity(data.productId, data.newQuantity);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
