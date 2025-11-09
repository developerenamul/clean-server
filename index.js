const express = require("express");
const { MongoClient, ServerApiVersion } = require("mongodb");

const cors = require("cors");

const app = express();

const port = process.env.PORT || 5000;

// middleWare
app.use(cors());
app.use(express.json());

// database connection

// S6nCk3BmMeE3VBZT
// cleanUp-db

const uri =
  "mongodb+srv://cleanUp-db:S6nCk3BmMeE3VBZT@cluster0.41z5xzz.mongodb.net/?appName=Cluster0";

app.get("/", (req, res) => {
  res.send("hello from root");
});

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // All Collections
    const db = client.db("CleanUpHub");
    const usersCollection = db.collection("users");

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log("im running from ", port);
});
