export type SavedAddressLabel = "Home" | "Work" | "Other";

export interface SavedAddress {
  id: string;
  label: SavedAddressLabel;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface PromecOrder {
  id: string;
  invoiceNumber?: string;
  sourceSite?: string;
  createdAt: string;
  updatedAt: string;
  idempotencyKey?: string;

  orderStatus:
    | "pending_payment"
    | "confirmed"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled"
    | "refunded"
    | "sequence_lock";

  customer: {
    fullName: string;
    phone: string;
    email: string;
    shippingAddress: string;
    city: string;
    state: string;
    pincode: string;
    altPhone?: string;
    gstNumber?: string;
    customerType?: "retail" | "commercial";
    companyName?: string;
  };

  items: Array<{
    productId: string;
    productName: string;
    variantId: string;
    variantName: string;
    color: string;
    quantity: number;
    unitPriceInINR: number;
    unitMrpInINR: number;
    totalAmountInINR: number;
  }>;

  pricing: {
    subtotalInINR: number;
    discountInINR: number;
    shippingFeeInINR: number;
    handlingFeeInINR: number;
    codFeeInINR: number;
    finalTotalInINR: number;
    currency: "INR";
  };

  payment: {
    method: "FULL_ONLINE" | "COD_ADVANCE" | "EMI";
    provider: "RAZORPAY";
    mode?: "UPI" | "CARD" | "NETBANKING" | "WALLET" | "EMI";
    status: "pending" | "processing" | "captured" | "failed" | "refunded";
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    razorpaySignature?: string;
    invoiceNumber?: string;
    razorpayInvoiceId?: string;
    razorpayInvoiceUrl?: string;
    invoiceUrl?: string;
    qrCodeId?: string;
    amountRequiredInPaise: number;
    amountPaidInPaise: number;
    amountDueInPaise: number;
    capturedAt?: string;
    failureReason?: string;
    subventionDiscountInINR?: number;
    netSettlementInINR?: number;
    isNoCostEmi?: boolean;
    emiDetails?: {
      bank: string;
      bankCode: string;
      tenure: number;
      monthlyAmount: number;
    };
  };

  fulfillment: {
    status: "pending" | "processing" | "completed" | "failed" | "cancelled";
    fulfillmentStartedAt?: string;
    fulfillmentCompletedAt?: string;
    waybill?: string;
    shipmentId?: string;
    courier?: string;
    error?: string;
    googleSheetSynced?: boolean;
    emailSent?: boolean;
    invoiceEmailSent?: boolean;
    smsSent?: boolean;
    whatsappSent?: boolean;
    invoiceGenerated?: boolean;
  };
}

export interface DisputeStatusUpdate {
  timestamp: string;
  status: DisputeStatus;
  note: string;
  author: string;
}

export type DisputeType =
  | "replacement"
  | "dispute"
  | "return_refund"
  | "service_request";

export type DisputeStatus =
  | "submitted"
  | "under_review"
  | "approved"
  | "dispatched"
  | "resolved"
  | "rejected";

export type DisputeReason =
  | "DAMAGED_IN_TRANSIT"
  | "PRESSURE_PUMP_ISSUE"
  | "MISSING_ACCESSORIES"
  | "WRONG_ITEM_COLOR"
  | "BATTERY_CHARGER_ISSUE"
  | "COURIER_DELAY_DELIVERY"
  | "PERFORMANCE_DEFECT"
  | "OTHER";

export type PreferredResolution =
  | "express_replacement"
  | "send_missing_parts"
  | "technician_call"
  | "refund";

export interface PromecDispute {
  id: string;
  createdAt: string;
  updatedAt: string;
  orderId: string;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
    shippingAddress: string;
    city: string;
    state: string;
    pincode: string;
  };
  type: DisputeType;
  reason: DisputeReason;
  reasonLabel: string;
  description: string;
  preferredResolution: PreferredResolution;
  itemDetails: {
    productName: string;
    variantName?: string;
    color?: string;
  };
  attachmentNames?: string[];
  verificationProof?: {
    unboxingVideo: string;
    testingVideo: string;
    customerReview: string;
  };
  status: DisputeStatus;
  timeline: DisputeStatusUpdate[];
  resolutionDetails?: {
    replacementWaybill?: string;
    courierName?: string;
    dispatchDate?: string;
    notes?: string;
  };
}

export type TicketCategory =
  | "order_tracking"
  | "technical_support"
  | "warranty_claim"
  | "callback_request"
  | "general_inquiry";

export type TicketPriority = "normal" | "high" | "urgent";
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";

export interface SupportMessage {
  id: string;
  sender: "customer" | "support";
  senderName: string;
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  createdAt: string;
  updatedAt: string;
  customerPhone: string;
  customerName: string;
  customerEmail?: string;
  orderId?: string;
  category: TicketCategory;
  categoryLabel: string;
  subject: string;
  priority: TicketPriority;
  status: TicketStatus;
  callbackRequested?: boolean;
  messages: SupportMessage[];
}
