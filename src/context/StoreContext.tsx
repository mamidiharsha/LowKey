"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, type Product } from "@/data/products";

export interface CartItem {
  key: string; // productId::color::size
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  skinType: string;
  joinedAt: string;
}

interface StoredAccount extends UserProfile {
  password: string;
}

export interface OrderRecord {
  id: string;
  userEmail: string;
  date: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
  city: string;
}

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: UserProfile | null;
  orders: OrderRecord[];
  hydrated: boolean;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toast: ToastMessage | null;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (
    product: Product,
    options?: {
      color?: string;
      size?: string;
      quantity?: number;
      openDrawer?: boolean;
      silent?: boolean;
    }
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  login: (email: string, password: string) => AuthResult;
  register: (
    name: string,
    email: string,
    password: string,
    skinType?: string
  ) => AuthResult;
  logout: () => void;
  recordOrder: (order: Omit<OrderRecord, "date" | "userEmail">) => void;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  showToast: (title: string, description?: string) => void;
  dismissToast: () => void;
  wishlistProducts: Product[];
}

const CART_STORAGE_KEY = "lowkey_cart_v1";
const WISHLIST_STORAGE_KEY = "lowkey_wishlist_v1";
const USER_STORAGE_KEY = "lowkey_user_v1";
const ACCOUNTS_STORAGE_KEY = "lowkey_accounts_v1";
const ORDERS_STORAGE_KEY = "lowkey_orders_v1";

// Pre-seeded demo member so reviewers can sign in immediately.
const DEMO_ACCOUNT: StoredAccount = {
  id: "usr-demo-1",
  name: "Maya Kapoor",
  email: "maya@lowkeyskin.in",
  password: "lowkey123",
  skinType: "Combination",
  joinedAt: "2026-09-12",
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [accounts, setAccounts] = useState<StoredAccount[]>([DEMO_ACCOUNT]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedAccounts = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (savedAccounts) {
        const parsed: StoredAccount[] = JSON.parse(savedAccounts);
        if (!parsed.some((a) => a.email === DEMO_ACCOUNT.email)) {
          setAccounts([DEMO_ACCOUNT, ...parsed]);
        } else {
          setAccounts(parsed);
        }
      }

      const savedUser = localStorage.getItem(USER_STORAGE_KEY);
      if (savedUser) setUser(JSON.parse(savedUser));

      const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    } catch {}
  }, [accounts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      if (user) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {}
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  const showToast = useCallback((title: string, description?: string) => {
    setToast({ id: Date.now(), title, description });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        color?: string;
        size?: string;
        quantity?: number;
        openDrawer?: boolean;
        silent?: boolean;
      }
    ) => {
      const color = options?.color ?? product.colors[0]?.name ?? "Signature";
      const size = options?.size ?? product.sizes[0] ?? "30 ml";
      const quantity = options?.quantity ?? 1;
      const key = `${product.id}::${color}::${size}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(item.quantity + quantity, 10) }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            color,
            size,
            quantity,
          },
        ];
      });

      if (options?.openDrawer) {
        setIsCartOpen(true);
      } else if (!options?.silent) {
        showToast("Added to bag", `${product.name} · ${color} / ${size}`);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(quantity, 10) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast("Removed from saved", product.name);
          return prev.filter((id) => id !== product.id);
        }
        showToast("Saved for later", product.name);
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const login = useCallback(
    (email: string, password: string): AuthResult => {
      const normalized = email.trim().toLowerCase();
      const match = accounts.find(
        (acc) => acc.email.toLowerCase() === normalized
      );
      if (!match) {
        return {
          ok: false,
          error: "No account found for this email. Create one to get started.",
        };
      }
      if (match.password !== password) {
        return { ok: false, error: "Incorrect password. Please try again." };
      }
      const profile: UserProfile = {
        id: match.id,
        name: match.name,
        email: match.email,
        skinType: match.skinType,
        joinedAt: match.joinedAt,
      };
      setUser(profile);
      showToast("Welcome back", `Signed in as ${profile.name}`);
      return { ok: true };
    },
    [accounts, showToast]
  );

  const register = useCallback(
    (
      name: string,
      email: string,
      password: string,
      skinType = "All Skin Types"
    ): AuthResult => {
      const normalized = email.trim().toLowerCase();
      if (accounts.some((acc) => acc.email.toLowerCase() === normalized)) {
        return {
          ok: false,
          error: "An account with this email already exists. Please sign in.",
        };
      }
      const newAcc: StoredAccount = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: normalized,
        password,
        skinType,
        joinedAt: new Date().toISOString().slice(0, 10),
      };
      setAccounts((prev) => [newAcc, ...prev]);
      const profile: UserProfile = {
        id: newAcc.id,
        name: newAcc.name,
        email: newAcc.email,
        skinType: newAcc.skinType,
        joinedAt: newAcc.joinedAt,
      };
      setUser(profile);
      showToast("Account created", `Welcome to LOWKEY, ${profile.name}`);
      return { ok: true };
    },
    [accounts, showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast("Signed out", "Your bag and saved routine stay intact.");
  }, [showToast]);

  const recordOrder = useCallback(
    (order: Omit<OrderRecord, "date" | "userEmail">) => {
      if (!user) return;
      const entry: OrderRecord = {
        ...order,
        userEmail: user.email,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      setOrders((prev) => [entry, ...prev]);
    },
    [user]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const userOrders = useMemo(
    () => (user ? orders.filter((o) => o.userEmail === user.email) : []),
    [orders, user]
  );

  const value: StoreContextValue = {
    cart,
    wishlist,
    user,
    orders: userOrders,
    hydrated,
    isCartOpen,
    isSearchOpen,
    toast,
    cartCount,
    cartSubtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    login,
    register,
    logout,
    recordOrder,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    showToast,
    dismissToast: () => setToast(null),
    wishlistProducts,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
