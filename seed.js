require('dotenv').config();

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Contact = require('./models/Contact');

const sampleContacts = [
  {
    name: 'Ava Patel',
    email: 'ava.patel@example.com',
    phone: '+1 415-555-0148',
    address: '120 Market St, San Francisco, CA',
    notes: 'Met at the regional dev conference. Follow up about the API talk.',
    favorite: true,
  },
  {
    name: 'Liam Chen',
    email: 'liam.chen@example.com',
    phone: '+1 212-555-0173',
    address: '88 Lexington Ave, New York, NY',
    notes: 'Backend engineer, prefers email over calls.',
    favorite: false,
  },
  {
    name: 'Sofia Garcia',
    email: 'sofia.garcia@example.com',
    phone: '+34 612 345 678',
    address: 'Calle Mayor 4, Madrid',
    notes: '',
    favorite: true,
  },
  {
    name: 'Noah Williams',
    email: 'noah.williams@example.com',
    phone: '+44 7700 900123',
    address: '10 Downing Close, London',
    notes: 'Old college roommate, now in fintech.',
    favorite: false,
  },
  {
    name: 'Maya Okafor',
    email: 'maya.okafor@example.com',
    phone: '+234 802 123 4567',
    address: '14 Allen Avenue, Lagos',
    notes: 'Product designer — sent over the new mockups last week.',
    favorite: false,
  },
];

const seed = async () => {
  await connectDB();
  try {
    await Contact.deleteMany();
    await Contact.insertMany(sampleContacts);
    console.log(`Seeded ${sampleContacts.length} sample contacts.`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

seed();
