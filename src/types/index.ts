export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  memberSince: string;
}

export interface Car {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  currency: string;
  mileage: number;
  engineSize: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
  bodyType: 'Sedan' | 'SUV' | 'Coupe' | 'Hatchback' | 'Truck' | 'Van';
  driveType: 'FWD' | 'RWD' | 'AWD' | '4WD';
  color: string;
  images: string[];
  description: string;
  region: string;
  city: string;
  createdAt: string;
  sellerId: string;
  isPremium?: boolean;
  isTop?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface Chat {
  id: string;
  carId: string;
  participants: string[];
  lastMessage: Message;
  unreadCount: number;
}
