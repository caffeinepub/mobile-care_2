import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    quantity: bigint;
    category: string;
    price: bigint;
}
export interface Repair {
    id: bigint;
    customerName: string;
    status: RepairStatus;
    cost: bigint;
    mobileNumber: string;
    repairDate: string;
    phoneModel: string;
    problemDescription: string;
    category: string;
}
export enum RepairStatus {
    pending = "pending",
    complete = "complete"
}
export interface backendInterface {
    addProduct(name: string, category: string, price: bigint, quantity: bigint): Promise<bigint>;
    addRepair(customerName: string, mobileNumber: string, phoneModel: string, problemDescription: string, repairDate: string, cost: bigint, category: string): Promise<bigint>;
    getAllProducts(): Promise<Array<Product>>;
    getAllRepairs(): Promise<Array<Repair>>;
    getProductById(productId: bigint): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getRepairById(repairId: bigint): Promise<Repair>;
    getRepairsByCategory(category: string): Promise<Array<Repair>>;
    updateProductQuantity(productId: bigint, newQuantity: bigint): Promise<void>;
    updateRepairStatus(repairId: bigint, newStatus: RepairStatus): Promise<void>;
}
