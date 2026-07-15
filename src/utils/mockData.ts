import { Car, Category, Brand, User } from '../types';

export const mockUser: User = {
  id: 'u1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: 'https://i.pravatar.cc/150?img=11',
  phone: '+1 234 567 8900',
  memberSince: '2022-01-15T00:00:00Z',
};

export const categories: Category[] = [
  { id: 'c1', name: 'Sedan', icon: 'car' },
  { id: 'c2', name: 'SUV', icon: 'car-side' }, // Note: Using Lucide icons or similar generic names
  { id: 'c3', name: 'Truck', icon: 'truck' },
  { id: 'c4', name: 'Van', icon: 'van' },
  { id: 'c5', name: 'Coupe', icon: 'car-front' },
  { id: 'c6', name: 'Electric', icon: 'zap' },
];

export const popularBrands: Brand[] = [
  { id: 'b1', name: 'Toyota', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_carlogo.svg' },
  { id: 'b2', name: 'Mercedes-Benz', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg' },
  { id: 'b3', name: 'BMW', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg' },
  { id: 'b4', name: 'Audi', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Audi-Logo_2016.svg' },
  { id: 'b5', name: 'Tesla', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg' },
];

export const mockCars: Car[] = [
  {
    id: 'car1',
    title: 'Mercedes-Benz S-Class S 500',
    brand: 'Mercedes-Benz',
    model: 'S-Class',
    year: 2023,
    price: 120000,
    currency: 'USD',
    mileage: 5000,
    engineSize: 3.0,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    driveType: 'AWD',
    color: 'Obsidian Black',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Pristine condition S-Class with all options included. AMG Line, Burmester 3D surround sound, Panoramic sunroof.',
    region: 'Tashkent',
    city: 'Tashkent',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    sellerId: 'u2',
    isPremium: true,
    isTop: true,
  },
  {
    id: 'car2',
    title: 'BMW X5 xDrive40i',
    brand: 'BMW',
    model: 'X5',
    year: 2022,
    price: 75000,
    currency: 'USD',
    mileage: 25000,
    engineSize: 3.0,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    driveType: 'AWD',
    color: 'Alpine White',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Great family SUV with M Sport package. One owner, fully serviced at official dealer.',
    region: 'Samarkand',
    city: 'Samarkand',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    sellerId: 'u3',
    isPremium: false,
    isTop: true,
  },
  {
    id: 'car3',
    title: 'Toyota Camry 3.5 V6',
    brand: 'Toyota',
    model: 'Camry',
    year: 2021,
    price: 35000,
    currency: 'USD',
    mileage: 45000,
    engineSize: 3.5,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    driveType: 'FWD',
    color: 'Silver Metallic',
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Reliable and fast. Leather interior, JBL audio, HUD. No accidents.',
    region: 'Tashkent',
    city: 'Tashkent',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    sellerId: 'u4',
    isPremium: false,
  },
  {
    id: 'car4',
    title: 'Tesla Model S Plaid',
    brand: 'Tesla',
    model: 'Model S',
    year: 2024,
    price: 110000,
    currency: 'USD',
    mileage: 1000,
    engineSize: 0,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    driveType: 'AWD',
    color: 'Solid Black',
    images: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=1000'
    ],
    description: 'Brand new Model S Plaid. 1020 hp, yoke steering wheel, FSD included.',
    region: 'Tashkent',
    city: 'Tashkent',
    createdAt: new Date().toISOString(),
    sellerId: 'u5',
    isPremium: true,
    isTop: true,
  }
];
