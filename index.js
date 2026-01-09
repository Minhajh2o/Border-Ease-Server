const express = require('express')
const cors = require('cors')
const path = require('path')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const app = express()
const port = process.env.PORT || 3000

// Middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.ky8ebme.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server (optional starting in v4.7)
    await client.connect();

    const database = client.db("Border-Ease");
    const visasCollection = database.collection("visas");
    const usersCollection = database.collection("users");
    const applicationsCollection = database.collection("applications");

    // ==================== VISAS ROUTES ====================

    // GET all visas (with optional limit)
    app.get('/visas', async (req, res) => {
      const limit = parseInt(req.query.limit) || 0;
      const result = await visasCollection.find().sort({ createdAt: -1 }).limit(limit).toArray();
      res.send(result);
    });

    // GET single visa by ID
    app.get('/visas/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await visasCollection.findOne(query);
      res.send(result);
    });

    // GET visas by user email (My Added Visas)
    app.get('/visas/user/:email', async (req, res) => {
      const email = req.params.email;
      const query = { addedBy: email };
      const result = await visasCollection.find(query).sort({ createdAt: -1 }).toArray();
      res.send(result);
    });

    // POST new visa
    app.post('/visas', async (req, res) => {
      const newVisa = req.body;
      const result = await visasCollection.insertOne(newVisa);
      res.send(result);
    });

    // PUT update visa
    app.put('/visas/:id', async (req, res) => {
      const id = req.params.id;
      const updatedVisa = req.body;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: false };
      const updateDoc = {
        $set: {
          countryName: updatedVisa.countryName,
          countryImage: updatedVisa.countryImage,
          visaType: updatedVisa.visaType,
          processingTime: updatedVisa.processingTime,
          fee: updatedVisa.fee,
          validity: updatedVisa.validity,
          applicationMethod: updatedVisa.applicationMethod,
          ageRestriction: updatedVisa.ageRestriction,
          description: updatedVisa.description,
          requiredDocuments: updatedVisa.requiredDocuments
        }
      };
      const result = await visasCollection.updateOne(filter, updateDoc, options);
      res.send(result);
    });

    // DELETE visa
    app.delete('/visas/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await visasCollection.deleteOne(query);
      res.send(result);
    });

    // ==================== APPLICATIONS ROUTES ====================

    // GET all applications
    app.get('/applications', async (req, res) => {
      const result = await applicationsCollection.find().toArray();
      res.send(result);
    });

    // GET applications by user email (My Visa Applications)
    app.get('/applications/user/:email', async (req, res) => {
      const email = req.params.email;
      const query = { applicantEmail: email };
      const result = await applicationsCollection.find(query).sort({ appliedDate: -1 }).toArray();
      res.send(result);
    });

    // POST new application
    app.post('/applications', async (req, res) => {
      const newApplication = req.body;
      const result = await applicationsCollection.insertOne(newApplication);
      res.send(result);
    });

    // DELETE application (cancel application)
    app.delete('/applications/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await applicationsCollection.deleteOne(query);
      res.send(result);
    });

    // ==================== USERS ROUTES ====================

    // GET users
    app.get('/users', async (req, res) => {
      const result = await usersCollection.find().toArray();
      res.send(result);
    });

    // GET single user by email
    app.get('/users/:email', async (req, res) => {
      const email = req.params.email;
      const query = { email: email };
      const result = await usersCollection.findOne(query);
      res.send(result || { message: 'User not found' });
    });

    // POST users (create new user - used during registration)
    app.post('/users', async (req, res) => {
      const newUser = req.body;
      // Check if user already exists
      const existingUser = await usersCollection.findOne({ email: newUser.email });
      if (existingUser) {
        // Update last login time for existing user
        await usersCollection.updateOne(
          { email: newUser.email },
          { $set: { lastLoginAt: new Date().toISOString() } }
        );
        return res.send({ message: 'User already exists', insertedId: null });
      }
      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });

    // PUT update user
    app.put('/users/:email', async (req, res) => {
      const email = req.params.email;
      const updatedUser = req.body;
      const filter = { email: email };
      const options = { upsert: true };
      const updateDoc = {
        $set: updatedUser
      };
      const result = await usersCollection.updateOne(filter, updateDoc, options);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('Border-Ease API Server is running!')
})

app.listen(port, () => {
  console.log(`Border-Ease Server listening on port ${port}`)
})
