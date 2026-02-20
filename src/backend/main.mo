import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type RepairStatus = {
    #pending;
    #complete;
  };

  type Repair = {
    id : Nat;
    customerName : Text;
    mobileNumber : Text;
    phoneModel : Text;
    problemDescription : Text;
    repairDate : Text;
    cost : Nat;
    status : RepairStatus;
    category : Text;
  };

  type Product = {
    id : Nat;
    name : Text;
    category : Text;
    price : Nat;
    quantity : Nat;
  };

  let repairMap = Map.empty<Nat, Repair>();
  let productMap = Map.empty<Nat, Product>();

  var nextRepairId = 0;
  var nextProductId = 0;

  func getNextRepairId() : Nat {
    let id = nextRepairId;
    nextRepairId += 1;
    id;
  };

  func getNextProductId() : Nat {
    let id = nextProductId;
    nextProductId += 1;
    id;
  };

  public shared ({ caller }) func addRepair(
    customerName : Text,
    mobileNumber : Text,
    phoneModel : Text,
    problemDescription : Text,
    repairDate : Text,
    cost : Nat,
    category : Text,
  ) : async Nat {
    let id = getNextRepairId();
    let repair : Repair = {
      id;
      customerName;
      mobileNumber;
      phoneModel;
      problemDescription;
      repairDate;
      cost;
      status = #pending;
      category;
    };
    repairMap.add(id, repair);
    id;
  };

  public shared ({ caller }) func updateRepairStatus(repairId : Nat, newStatus : RepairStatus) : async () {
    switch (repairMap.get(repairId)) {
      case (null) { Runtime.trap("Repair record not found") };
      case (?repair) {
        let updatedRepair = {
          repair with status = newStatus;
        };
        repairMap.add(repairId, updatedRepair);
      };
    };
  };

  public shared ({ caller }) func addProduct(
    name : Text,
    category : Text,
    price : Nat,
    quantity : Nat,
  ) : async Nat {
    let id = getNextProductId();
    let product : Product = {
      id;
      name;
      category;
      price;
      quantity;
    };
    productMap.add(id, product);
    id;
  };

  public shared ({ caller }) func updateProductQuantity(productId : Nat, newQuantity : Nat) : async () {
    switch (productMap.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) {
        let updatedProduct = {
          product with quantity = newQuantity;
        };
        productMap.add(productId, updatedProduct);
      };
    };
  };

  public query ({ caller }) func getRepairById(repairId : Nat) : async Repair {
    switch (repairMap.get(repairId)) {
      case (null) { Runtime.trap("Repair record not found") };
      case (?repair) { repair };
    };
  };

  public query ({ caller }) func getProductById(productId : Nat) : async Product {
    switch (productMap.get(productId)) {
      case (null) { Runtime.trap("Product not found") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllRepairs() : async [Repair] {
    repairMap.values().toArray();
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    productMap.values().toArray();
  };

  public query ({ caller }) func getRepairsByCategory(category : Text) : async [Repair] {
    let categoryRepairs = repairMap.values().toArray().filter(
      func(r) { r.category == category }
    );
    categoryRepairs;
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    let categoryProducts = productMap.values().toArray().filter(
      func(p) { p.category == category }
    );
    categoryProducts;
  };
};
