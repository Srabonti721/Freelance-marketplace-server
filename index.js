const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json())

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.efzq5bn.mongodb.net/?appName=Cluster0`;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
client.connect().catch(console.dir);
const freelancerCollection = client.db("freelancerDB").collection("task");

app.post('/task', async(req, res)=>{
  const addTask = req.body;
  const result = await freelancerCollection.insertOne(addTask);
  res.send(result)
  // console.log(req.body);
})

    // Send a ping to confirm a successful connection
     client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

app.get('/', (req, res)=>{
    res.send("freelancer marketplace is running")
})

app.listen(port, ()=>{
    console.log(`Example Freelance marketplace on port ${port}`);
    
})
module.exports = app;
