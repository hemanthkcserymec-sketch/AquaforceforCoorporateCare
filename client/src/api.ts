import type {
  AddressItem,
  InquiryItem,
  OrderItem,
  ProductData,
  ReviewItem,
  UserProfile,
  WarrantyItem,
} from './types';

const TOKEN_KEY = 'aquaforce_auth_token';

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(url, { ...options, headers });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data as T;
}

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

export const api = {
  getProduct: () => apiFetch<{ product: ProductData }>('/api/product'),
  getReviews: () => apiFetch<{ reviews: ReviewItem[] }>('/api/reviews'),
  sendOtp: (payload: { name: string; phone: string }) =>
    apiFetch<{ sessionId: string; phone: string; maskedPhone: string; expiresInSeconds: number; devOtp: string }>(
      '/api/auth/send-otp',
      { method: 'POST', body: JSON.stringify(payload) }
    ),
  verifyOtp: (payload: { sessionId: string; otp: string }) =>
    apiFetch<{ token: string; user: UserProfile; addresses: AddressItem[] }>('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  demoLogin: () =>
    apiFetch<{ token: string; user: UserProfile }>('/api/auth/demo-login', { method: 'POST' }),
  getAccount: () =>
    apiFetch<{ user: UserProfile; addresses: AddressItem[]; orders: OrderItem[]; warranties: WarrantyItem[] }>(
      '/api/account/me'
    ),
  updateProfile: (payload: { name: string; email?: string; gstin?: string; city?: string }) =>
    apiFetch<{ user: UserProfile }>('/api/account/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  addAddress: (payload: { label: string; addressLine: string; city: string; state: string; pincode: string }) =>
    apiFetch<{ address: AddressItem }>('/api/account/addresses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteAddress: (id: number) =>
    apiFetch<{ deleted: boolean }>(`/api/account/addresses/${id}`, { method: 'DELETE' }),
  createOrder: (payload: {
    customerName: string;
    phone: string;
    email: string;
    gstin?: string;
    addressLine: string;
    city: string;
    state: string;
    pincode: string;
    orderNotes?: string;
    color: 'Blue' | 'Yellow';
    quantity: number;
    paymentMethod: 'online' | 'emi' | 'cod';
    emiMonths?: number;
  }) => apiFetch<{ order: OrderItem }>('/api/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getOrder: (orderNumber: string) => apiFetch<{ order: OrderItem }>(`/api/orders/${orderNumber}`),
  getUpiQr: (amount: number, ref: string) =>
    apiFetch<{ upiUri: string; qrDataUrl: string; amount: number }>(
      `/api/payment/upi-qr?amount=${encodeURIComponent(amount)}&ref=${encodeURIComponent(ref)}`
    ),
  createInquiry: (payload: {
    fullName: string;
    companyName: string;
    workEmail: string;
    phone: string;
    quantity: string;
    requirements: string;
  }) => apiFetch<{ inquiry: InquiryItem }>('/api/inquiries', { method: 'POST', body: JSON.stringify(payload) }),
  registerWarranty: (payload: {
    serialNumber: string;
    orderNumber?: string;
    purchaseDate: string;
    facilityName?: string;
  }) => apiFetch<{ warranty: WarrantyItem }>('/api/warranty', { method: 'POST', body: JSON.stringify(payload) }),
  submitContact: (payload: { name: string; phone: string; email?: string; message: string }) =>
    apiFetch<{ contact: { id: number } }>('/api/contact', { method: 'POST', body: JSON.stringify(payload) }),
};
