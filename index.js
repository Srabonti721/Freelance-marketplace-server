const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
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

app.get('/task', async(req, res)=>{
  const query = freelancerCollection.find();
  const result = await query.toArray();
  res.send(result)
})

app.get('/task/:id', async(req, res)=>{
  const id = req.params.id;
  const filter = {_id: new ObjectId(id)};
  const result = await freelancerCollection.findOne(filter)
res.send(result)
  
})
// mytask
app.get('/myTask', async(req, res)=>{
  const email = req.query.email
const query = {
  email:email
}
const result = await freelancerCollection.find(query).toArray()
res.send(result)
})

// feature task
app.get('/featuredTasks', async(req, res)=>{
  const result = await freelancerCollection.find().sort({deadline:-1}).limit(6).toArray();
  res.send(result)
  
})

app.post('/task', async(req, res)=>{
  const addTask = req.body;
  const result = await freelancerCollection.insertOne(addTask);
  res.send(result)
})

app.put('/task/:id', async(req, res)=>{
  const id = req.params.id ;
  const filter = {_id: new ObjectId(id)};
  const updatedForm = req.body;
  const updatedDoc = {
    $set: updatedForm
  }
  const option = {upsert: true}
const result = await freelancerCollection.updateOne(filter, updatedDoc, option);
res.send(result)
  
})

app.delete('/task/:id', async(req, res)=>{
  const id = req.params.id;
  const query = {_id: new ObjectId(id)}
  const result = await freelancerCollection.deleteOne(query);
  res.send(result)
})

app.get('/', (req, res)=>{
    res.send("freelancer marketplace is running")
})

app.listen(port, ()=>{
    console.log(`Example Freelance marketplace on port ${port}`);
    
})
module.exports = app;
