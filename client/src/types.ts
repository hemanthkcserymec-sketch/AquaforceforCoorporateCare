export interface ProductColor {
  id: 'Blue' | 'Yellow';
  name: string;
  hex: string;
  image: string;
}

export interface EmiPlan {
  months: number;
  monthly: number;
  label: string;
}

export interface CorporateApplication {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  specs: string[];
}

export interface ComparisonRow {
  feature: string;
  corded: string;
  aquaforce: string;
}

export interface ProductData {
  id: string;
  name: string;
  subtitle: string;
  mrp: number;
  sale_price: number;
  discount_percent: number;
  savings_amount: number;
  cod_fee: number;
  upi_discount: number;
  shipping_fee: number;
  carry_bag_included: boolean;
  delivery_window: string;
  rating: number;
  review_count: number;
  emi_plans: EmiPlan[];
  colors: ProductColor[];
  highlights: { title: string; desc: string }[];
  specs: { label: string; value: string }[];
  whatsInTheBox: string[];
  applications: CorporateApplication[];
  comparisonRows: ComparisonRow[];
}

export interface ReviewItem {
  id: number;
  reviewer_name: string;
  reviewer_role: string;
  quote: string;
  rating: number;
  avatar_color: string;
}

export interface UserProfile {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  gstin: string | null;
  city: string | null;
  verified: number;
}

export interface AddressItem {
  id: number;
  user_id: number;
  label: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  is_default: number;
}

export interface OrderItem {
  id: number;
  order_number: string;
  customer_name: string;
  phone: string;
  email: string;
  gstin: string | null;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  order_notes: string | null;
  color: string;
  quantity: number;
  payment_method: 'online' | 'emi' | 'cod';
  emi_months: number | null;
  mrp_total: number;
  discount_total: number;
  subtotal: number;
  upi_discount: number;
  cod_fee: number;
  shipping_fee: number;
  total_amount: number;
  advance_paid: number;
  balance_due: number;
  status: string;
  created_at: string;
}

export interface InquiryItem {
  id: number;
  reference_code: string;
  full_name: string;
  company_name: string;
  work_email: string;
  phone: string;
  quantity: string;
  requirements: string;
  status: string;
  created_at: string;
}

export interface WarrantyItem {
  id: number;
  serial_number: string;
  order_number: string | null;
  purchase_date: string;
  facility_name: string | null;
  status: string;
  created_at: string;
}
