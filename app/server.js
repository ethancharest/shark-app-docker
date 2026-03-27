const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const port = 8080;

// IMPORTANT: use service name "mongodb"
const url = 'mongodb://mongodb:27017';
const client = new MongoClient(url);

async function start() {
  await client.connect();
  const db = client.db('sharkdb');
  const collection = db.collection('sharks');

  // Insert shark if none exists
  const count = await collection.countDocuments();
  if (count === 0) {
    await collection.insertOne({
      name: "Great White Shark (Ethan Charest)"
    });
  }

  app.get('/', async (req, res) => {
    const sharks = await collection.find().toArray();
    const list = sharks.map(s => `<li>${s.name}</li>`).join('');
    res.send(`<h1>Shark Info</h1><ul>${list}</ul>`);
  });

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

start();
