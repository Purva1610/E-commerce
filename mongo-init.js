// MongoDB initialization script
// This script runs when the MongoDB container starts for the first time

// Switch to the urban_petals database
db = db.getSiblingDB('urban_petals');

// Create collections with validation
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'username', 'phone', 'password'],
      properties: {
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
        },
        username: {
          bsonType: 'string',
          minLength: 3,
          maxLength: 50
        },
        phone: {
          bsonType: 'string',
          pattern: '^[6-9]\\d{9}$'
        },
        password: {
          bsonType: 'string',
          minLength: 6
        },
        address: {
          bsonType: 'object',
          properties: {
            street: { bsonType: 'string' },
            city: { bsonType: 'string' },
            state: { bsonType: 'string' },
            pincode: { bsonType: 'string' },
            country: { bsonType: 'string' }
          }
        },
        tokens: {
          bsonType: 'array',
          items: {
            bsonType: 'object',
            required: ['token']
          }
        },
        cartProducts: {
          bsonType: 'array'
        },
        orders: {
          bsonType: 'array'
        },
        createdAt: {
          bsonType: 'date',
          default: new Date()
        }
      }
    }
  }
});

db.createCollection('products', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['productName', 'productPrice', 'productUrl', 'productCategory'],
      properties: {
        productName: {
          bsonType: 'string',
          minLength: 1,
          maxLength: 100
        },
        productPrice: {
          bsonType: 'number',
          minimum: 0
        },
        productUrl: {
          bsonType: 'string'
        },
        productCategory: {
          bsonType: 'string',
          enum: ['Roses', 'Tulips', 'Lilies', 'Sunflowers', 'Orchids', 'Mixed Bouquets']
        },
        comments: {
          bsonType: 'array'
        },
        rating: {
          bsonType: 'number',
          minimum: 0,
          maximum: 5
        },
        dateAdded: {
          bsonType: 'string'
        },
        createdAt: {
          bsonType: 'date',
          default: new Date()
        }
      }
    }
  }
});

db.createCollection('admins', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'companyName', 'phone', 'password'],
      properties: {
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
        },
        companyName: {
          bsonType: 'string',
          minLength: 2,
          maxLength: 100
        },
        phone: {
          bsonType: 'string',
          pattern: '^[6-9]\\d{9}$'
        },
        password: {
          bsonType: 'string',
          minLength: 6
        },
        tokens: {
          bsonType: 'array',
          items: {
            bsonType: 'object',
            required: ['token']
          }
        },
        products: {
          bsonType: 'array'
        },
        createdAt: {
          bsonType: 'date',
          default: new Date()
        }
      }
    }
  }
});

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ username: 1 }, { unique: true });
db.users.createIndex({ phone: 1 }, { unique: true });

db.products.createIndex({ productName: 1 });
db.products.createIndex({ productCategory: 1 });
db.products.createIndex({ productPrice: 1 });
db.products.createIndex({ rating: -1 });

db.admins.createIndex({ email: 1 }, { unique: true });
db.admins.createIndex({ companyName: 1 }, { unique: true });

// Insert sample data
const sampleProducts = [
  {
    _id: ObjectId(),
    productName: 'Red Rose',
    productPrice: 2499,
    productUrl: 'redrose.jpg',
    productCategory: 'Roses',
    comments: [],
    rating: 4.5,
    dateAdded: '2024-01-15',
    createdAt: new Date('2024-01-15')
  },
  {
    _id: ObjectId(),
    productName: 'Pink Tulip',
    productPrice: 1999,
    productUrl: 'pinktulip.jpg',
    productCategory: 'Tulips',
    comments: [],
    rating: 4.2,
    dateAdded: '2024-02-20',
    createdAt: new Date('2024-02-20')
  },
  {
    _id: ObjectId(),
    productName: 'White Lily',
    productPrice: 2899,
    productUrl: 'lily.jpg',
    productCategory: 'Lilies',
    comments: [],
    rating: 4.8,
    dateAdded: '2024-01-10',
    createdAt: new Date('2024-01-10')
  },
  {
    _id: ObjectId(),
    productName: 'Sunflower',
    productPrice: 1599,
    productUrl: 'sunflower.jpg',
    productCategory: 'Sunflowers',
    comments: [],
    rating: 4.6,
    dateAdded: '2024-03-05',
    createdAt: new Date('2024-03-05')
  },
  {
    _id: ObjectId(),
    productName: 'Orchid',
    productUrl: 'orchids.jpg',
    productPrice: 3799,
    productCategory: 'Orchids',
    comments: [],
    rating: 4.9,
    dateAdded: '2024-03-01',
    createdAt: new Date('2024-03-01')
  },
  {
    _id: ObjectId(),
    productName: 'Mixed Bouquet',
    productPrice: 3299,
    productUrl: 'mixedbouqute.jpg',
    productCategory: 'Mixed Bouquets',
    comments: [],
    rating: 4.3,
    dateAdded: '2024-02-15',
    createdAt: new Date('2024-02-15')
  },
  {
    _id: ObjectId(),
    productName: 'Pink Rose',
    productPrice: 2299,
    productUrl: 'pinkrose.jpg',
    productCategory: 'Roses',
    comments: [],
    rating: 4.4,
    dateAdded: '2024-01-25',
    createdAt: new Date('2024-01-25')
  },
  {
    _id: ObjectId(),
    productName: 'Yellow Rose',
    productPrice: 2199,
    productUrl: 'yellowrose.jpg',
    productCategory: 'Roses',
    comments: [],
    rating: 4.7,
    dateAdded: '2024-02-10',
    createdAt: new Date('2024-02-10')
  },
  {
    _id: ObjectId(),
    productName: 'Red Tulip',
    productPrice: 1899,
    productUrl: 'redtulip.jpg',
    productCategory: 'Tulips',
    comments: [],
    rating: 4.1,
    dateAdded: '2024-03-10',
    createdAt: new Date('2024-03-10')
  },
  {
    _id: ObjectId(),
    productName: 'Lavender Tulip',
    productPrice: 2099,
    productUrl: 'lavendertulip.jpg',
    productCategory: 'Tulips',
    comments: [],
    rating: 4.6,
    dateAdded: '2024-02-25',
    createdAt: new Date('2024-02-25')
  },
  {
    _id: ObjectId(),
    productName: 'Yellow Tulip',
    productPrice: 1799,
    productUrl: 'yellowtulip.jpg',
    productCategory: 'Tulips',
    comments: [],
    rating: 4.3,
    dateAdded: '2024-01-20',
    createdAt: new Date('2024-01-20')
  },
  {
    _id: ObjectId(),
    productName: 'Red Flower',
    productPrice: 2799,
    productUrl: 'redflower.jpg',
    productCategory: 'Mixed Bouquets',
    comments: [],
    rating: 4.5,
    dateAdded: '2024-03-15',
    createdAt: new Date('2024-03-15')
  },
  {
    _id: ObjectId(),
    productName: 'White Rose',
    productPrice: 2399,
    productUrl: 'whiterose.jpg',
    productCategory: 'Roses',
    comments: [],
    rating: 4.6,
    dateAdded: '2024-02-05',
    createdAt: new Date('2024-02-05')
  },
  {
    _id: ObjectId(),
    productName: 'Rose Bouquet',
    productUrl: 'bouqute.jpg',
    productPrice: 2999,
    productCategory: 'Roses',
    comments: [],
    rating: 4.7,
    dateAdded: '2024-03-20',
    createdAt: new Date('2024-03-20')
  },
  {
    _id: ObjectId(),
    productName: 'Simple Tulip',
    productUrl: 'tulip.jpg',
    productPrice: 1699,
    productCategory: 'Tulips',
    comments: [],
    rating: 4.0,
    dateAdded: '2024-01-05',
    createdAt: new Date('2024-01-05')
  }
];

// Insert sample products
db.products.insertMany(sampleProducts);

print('MongoDB initialization completed successfully!');
print(`Created ${sampleProducts.length} sample products`);
print('Database: urban_petals');
print('Collections: users, products, admins');
