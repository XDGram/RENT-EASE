export type PropertyType = "Flat" | "Mini flat" | "Self-contain" | "Terrace" | "Duplex" | "Penthouse";
export type ListingStatus = "Active" | "Draft" | "Rented";

export interface Property {
  id: string;
  title: string;
  neighborhood: string;
  city: string;
  address: string;
  /** Annual rent in Naira. */
  price: number;
  /** Annual service charge in Naira (estates and serviced buildings). */
  serviceCharge?: number;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  description: string;
  amenities: string[];
  landlordId: string;
  featured: boolean;
  listedAt: string;
  rating: number;
  reviews: number;
  status: ListingStatus;
  views?: number;
}

export interface Landlord {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  email: string;
  responseTime: string;
  joined: string;
  verified: boolean;
  rating: number;
}

export type ApplicationStatus = "Pending" | "Under review" | "Approved" | "Declined";

export interface Application {
  id: string;
  propertyId: string;
  applicantId: string;
  applicantName: string;
  applicantAvatar: string;
  applicantEmail: string;
  occupation: string;
  income: number;
  moveIn: string;
  leaseMonths: number;
  message: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface Message {
  id: string;
  from: "tenant" | "landlord";
  text: string;
  at: string;
}

export interface Thread {
  id: string;
  tenantId: string;
  tenantName: string;
  tenantAvatar: string;
  landlordId: string;
  propertyId: string;
  messages: Message[];
  unreadFor?: "tenant" | "landlord" | null;
}

export type MaintenanceStatus = "Open" | "In progress" | "Resolved";
export type MaintenancePriority = "Low" | "Medium" | "High";

export interface MaintenanceRequest {
  id: string;
  propertyId: string;
  tenantId: string;
  tenantName: string;
  category: "Plumbing" | "Electrical" | "Water supply" | "Appliance" | "Security" | "Noise complaint" | "Other";
  title: string;
  description: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  createdAt: string;
}

export interface Payment {
  id: string;
  date: string;
  description: string;
  amount: number;
  method: string;
  status: "Paid" | "Pending" | "Overdue";
}

export interface Inspection {
  id: string;
  propertyId: string;
  date: string;
  time: string;
  createdAt: string;
}

export type Role = "tenant" | "landlord";

export interface User {
  name: string;
  email: string;
  role: Role;
}

export interface Profile {
  name: string;
  email: string;
  phone: string;
  occupation: string;
  bio: string;
  notifyEmail: boolean;
  notifySms: boolean;
}

export interface TenantRecord {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  propertyId: string;
  leaseStart: string;
  leaseEnd: string;
  rent: number;
  paymentStatus: "Paid" | "Pending" | "Overdue";
}
