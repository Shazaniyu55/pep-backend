export enum UserRole {
  PASSENGER = 'passenger',
  DRIVER = 'driver',
  ADMIN = 'admin',
  AGENT = 'agent',
  GUEST = 'guest',
}

export enum PermissionLevel {
  READ = 'read',
  WRITE = 'write',
  FULL = 'full',
}



export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  PENDING = 'pending',
}



export enum PaymentStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum PaymentGateway {
  PAYSTACK = 'paystack',
  FLUTTERWAVE = 'flutterwave',
}





export enum NotificationType {
  TRIP_CREATED= 'trip_created',
  TRIP_BOOKED = 'trip_booked',
  TRIP_CANCELLED = 'trip_cancelled',
  TRIP_COMPLETED = 'trip_completed',
  PAYMENT_SUCCESS = 'payment_success',
  PAYMENT_FAILED = 'payment_failed',
  PAYOUT_APPROVED = 'payout_approved',
  PAYOUT_DECLINED = 'payout_declined',
  DOCUMENT_APPROVED = 'document_approved',
  DOCUMENT_REJECTED = 'document_rejected',
  BROADCAST = 'broadcast',
  ANNOUNCEMENT = 'announcement',
  OTP = 'otp',
}



export enum TransactionType {
  CREDIT = 'credit',
  DEBIT = 'debit',
  REFUND = 'refund',
  PAYOUT = 'payout',
}

export enum AppPlatform {
  ANDROID = 'android',
  IOS = 'ios',
}

export enum ContactSupportStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
}




export interface ReferralProgramDto {
  earningPerTrip: number;         // how much agent earns per completed trip
  maxEarningPerDriver: number;   // cap on earnings per referred driver
  referralBonus: number;           // one-time bonus on first referral
  isActive: boolean;               // toggle the whole program on/off
}

