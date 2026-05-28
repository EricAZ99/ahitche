import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Vendor = {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  address: string;
  city: string;
  avatar?: string;
  verified: boolean;
  joinedAt: string;
  totalSales: number;
  totalOrders: number;
  rating: number;
};

export type VendorProduct = {
  id: string;
  vendorId: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  stock: number;
  category: string;
  images: string[];
  status: "active" | "inactive" | "out_of_stock";
  createdAt: string;
  updatedAt: string;
};

export type VendorOrder = {
  id: string;
  vendorId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
};

type VendorStore = {
  vendor: Vendor | null;
  isAuthenticated: boolean;
  products: VendorProduct[];
  orders: VendorOrder[];
  login: (vendor: Vendor) => void;
  logout: () => void;
  addProduct: (product: Omit<VendorProduct, "id" | "vendorId" | "createdAt" | "updatedAt">) => void;
  updateProduct: (id: string, updates: Partial<VendorProduct>) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: VendorOrder["status"]) => void;
};

export const useVendor = create<VendorStore>()(persist(
  (set, get) => ({
    vendor: null,
    isAuthenticated: false,
    products: [],
    orders: [],
    
    login: (vendor) => {
      set({ vendor, isAuthenticated: true });
      // Charger les données mockées pour ce vendeur
      const mockProducts: VendorProduct[] = [
        {
          id: "prod-1",
          vendorId: vendor.id,
          name: "Pagne Wax Premium 6 yards",
          description: "Coton 100% • Tissé à Cotonou • Motif Akwaba",
          price: 38000,
          originalPrice: 48000,
          stock: 23,
          category: "textile",
          images: ["/assets/pagne.jpg"],
          status: "active",
          createdAt: "2024-12-01T10:00:00Z",
          updatedAt: "2024-12-15T14:30:00Z"
        },
        {
          id: "prod-2",
          vendorId: vendor.id,
          name: "Beurre de karité brut 500g",
          description: "Pur, non raffiné • Coopérative de Natitingou • Récolte 2024",
          price: 14000,
          originalPrice: 19000,
          stock: 0,
          category: "cosmetique",
          images: ["/assets/beurre_de_karite.jpg"],
          status: "out_of_stock",
          createdAt: "2024-11-15T09:00:00Z",
          updatedAt: "2024-12-10T16:20:00Z"
        }
      ];

      const mockOrders: VendorOrder[] = [
        {
          id: "ORD-001",
          vendorId: vendor.id,
          customerId: "cust-1",
          customerName: "Marie Adjovi",
          customerEmail: "marie.adjovi@email.com",
          items: [
            {
              productId: "prod-1",
              productName: "Pagne Wax Premium 6 yards",
              quantity: 2,
              price: 38000
            }
          ],
          total: 76000,
          status: "confirmed",
          shippingAddress: "Quartier Fidjrossè, Cotonou",
          createdAt: "2024-12-15T08:30:00Z",
          updatedAt: "2024-12-15T10:15:00Z"
        },
        {
          id: "ORD-002",
          vendorId: vendor.id,
          customerId: "cust-2",
          customerName: "Jean Koffi",
          customerEmail: "jean.koffi@email.com",
          items: [
            {
              productId: "prod-2",
              productName: "Beurre de karité brut 500g",
              quantity: 1,
              price: 14000
            }
          ],
          total: 14000,
          status: "delivered",
          shippingAddress: "Parakou, Borgou",
          createdAt: "2024-12-10T14:20:00Z",
          updatedAt: "2024-12-12T11:45:00Z"
        }
      ];

      set({ products: mockProducts, orders: mockOrders });
    },
    
    logout: () => set({ 
      vendor: null, 
      isAuthenticated: false, 
      products: [], 
      orders: [] 
    }),
    
    addProduct: (productData) => {
      const vendor = get().vendor;
      if (!vendor) return;
      
      const newProduct: VendorProduct = {
        ...productData,
        id: `prod-${Date.now()}`,
        vendorId: vendor.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      set(state => ({ 
        products: [...state.products, newProduct] 
      }));
    },
    
    updateProduct: (id, updates) => {
      set(state => ({
        products: state.products.map(product =>
          product.id === id
            ? { ...product, ...updates, updatedAt: new Date().toISOString() }
            : product
        )
      }));
    },
    
    deleteProduct: (id) => {
      set(state => ({
        products: state.products.filter(product => product.id !== id)
      }));
    },
    
    updateOrderStatus: (orderId, status) => {
      set(state => ({
        orders: state.orders.map(order =>
          order.id === orderId
            ? { ...order, status, updatedAt: new Date().toISOString() }
            : order
        )
      }));
    }
  }),
  {
    name: "vendor-storage",
  }
));