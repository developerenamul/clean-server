// const express = require("express");
// const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();
// const port = process.env.PORT || 5000;

// // 🔹 Middlewares
// app.use(cors());
// app.use(express.json());

// // 🔹 MongoDB Connection URI
// const uri =
//   "mongodb+srv://cleanUp-db:S6nCk3BmMeE3VBZT@cluster0.41z5xzz.mongodb.net/?appName=Cluster0";

// // Example:
// // DB_USER=cleanUp-db
// // DB_PASS=S6nCk3BmMeE3VBZT

// // 🔹 Create MongoDB Client
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   },
// });

// // 🔹 Root Route
// app.get("/", (req, res) => {
//   res.send("✅ CleanUpHub Server is Running...");
// });

// // 🔹 Run Function
// async function run() {
//   try {
//     await client.connect();
//     const db = client.db("CleanUpHub");
//     const usersCollection = db.collection("users");
//     const issuesCollection = db.collection("issues");
//     const contributionsCollection = db.collection("contributions");

//     console.log("✅ MongoDB Connected Successfully!");

//     // ==========================
//     // 🔸 POST: Save User (Register/Google Login)
//     // ==========================
//     app.post("/users", async (req, res) => {
//       const user = req.body;
//       const query = { email: user.email };

//       // Check if already exists
//       const existingUser = await usersCollection.findOne(query);
//       if (existingUser) {
//         return res.send({ message: "User already exists", insertedId: null });
//       }

//       const result = await usersCollection.insertOne(user);
//       res.send(result);
//     });

//     // ==========================
//     // 🔸 GET: All Users
//     // ==========================
//     app.get("/users", async (req, res) => {
//       const result = await usersCollection.find().toArray();
//       res.send(result);
//     });

//     // ==========================
//     // 🔸 POST: Add Issue
//     // ==========================
//     app.post("/issues", async (req, res) => {
//       const issue = req.body;
//       const result = await issuesCollection.insertOne(issue);
//       res.send(result);
//     });

//     // ==========================
//     // 🔸 GET: All Issues
//     // ==========================
//     app.get("/issues", async (req, res) => {
//       const result = await issuesCollection.find().toArray();
//       res.send(result);
//     });
//     // POST: Add new issue
//     app.post("/issues", async (req, res) => {
//       const issue = req.body;
//       const result = await issuesCollection.insertOne(issue);
//       res.send(result);
//     });
//     // get the specific issue
//     app.get("/issues/:id", async (req, res) => {
//       const id = req.params.id;
//       const query = { _id: new ObjectId(id) };
//       const result = await issuesCollection.findOne(query);
//       res.send(result);
//     });

//     // get the recent issue based on date
//     app.get("/latestIssues", async (req, res) => {
//       const result = await issuesCollection
//         .find()
//         .limit(6)
//         .sort({ date: -1 })
//         .toArray();
//       res.send(result);
//     });

//     // ==========================
//     // 🔸 POST: Add Contribution
//     // ==========================
//     app.post("/contributions", async (req, res) => {
//       const contribution = req.body;
//       const result = await contributionsCollection.insertOne(contribution);
//       res.send(result);
//     });

//     // ==========================
//     // 🔸 GET: Contributions by User
//     // ==========================
//     app.get("/contributions/byUser", async (req, res) => {
//       const email = req.query.email;
//       const query = { email };
//       const result = await contributionsCollection.find(query).toArray();
//       res.send(result);
//     });

//     // 🔸 GET: Contributions by Issue ID
//     app.get("/contributions/byIssue", async (req, res) => {
//       const issueId = req.query.issueId;
//       const query = { issueId };
//       const result = await contributionsCollection.find(query).toArray();
//       res.send(result);
//     });
//   } catch (err) {
//     console.log("❌ Error:", err);
//   }
// }
// run().catch(console.dir);

// // 🔹 Server Listen
// app.listen(port, () => {
//   console.log(`🚀 CleanUpHub Server running on port ${port}`);
// });

const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

// 🔹 Middlewares
app.use(cors());
app.use(express.json());

// 🔹 MongoDB Connection URI
const uri =
  "mongodb+srv://cleanUp-db:S6nCk3BmMeE3VBZT@cluster0.41z5xzz.mongodb.net/?appName=Cluster0";

// 🔹 Create MongoDB Client
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// 🔹 Root Route
app.get("/", (req, res) => {
  res.send("✅ CleanUpHub Server is Running...");
});

// 🔹 Run Function
async function run() {
  try {
    await client.connect();
    const db = client.db("CleanUpHub");
    const usersCollection = db.collection("users");
    const issuesCollection = db.collection("issues");
    const contributionsCollection = db.collection("contributions");

    console.log("✅ MongoDB Connected Successfully!");

    // ==========================
    // 🔸 POST: Save User
    // ==========================
    app.post("/users", async (req, res) => {
      const user = req.body;
      const query = { email: user.email };

      const existingUser = await usersCollection.findOne(query);
      if (existingUser) {
        return res.send({ message: "User already exists", insertedId: null });
      }

      const result = await usersCollection.insertOne(user);
      res.send(result);
    });

    // 🔸 GET: All Users
    app.get("/users", async (req, res) => {
      const result = await usersCollection.find().toArray();
      res.send(result);
    });

    // ==========================
    // 🔸 POST: Add Issue
    // ==========================
    app.post("/issues", async (req, res) => {
      const issue = req.body;
      const result = await issuesCollection.insertOne(issue);
      res.send(result);
    });

    // ==========================
    // 🔸 GET: All Issues OR Filter by email
    // ==========================
    app.get("/issues", async (req, res) => {
      const email = req.query.email;
      let query = {};
      if (email) query = { email }; // ✅ Added for My Issues Page

      const result = await issuesCollection.find(query).toArray();
      res.send(result);
    });

    // 🔸 GET: Specific Issue by ID
    app.get("/issues/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await issuesCollection.findOne(query);
      res.send(result);
    });

    // 🔸 GET: Latest Issues (for homepage)
    app.get("/latestIssues", async (req, res) => {
      const result = await issuesCollection
        .find()
        .sort({ date: -1 })
        .limit(6)
        .toArray();
      res.send(result);
    });

    // ==========================
    // 🔸 PUT: Update Issue (✅ Added for My Issues Page)
    // ==========================
    app.put("/issues/:id", async (req, res) => {
      const id = req.params.id;
      const updatedData = req.body;
      const filter = { _id: new ObjectId(id) };
      const updateDoc = {
        $set: {
          title: updatedData.title,
          category: updatedData.category,
          amount: updatedData.amount,
          description: updatedData.description,
          status: updatedData.status,
        },
      };
      const result = await issuesCollection.updateOne(filter, updateDoc);
      res.send(result);
    });

    // ==========================
    // 🔸 DELETE: Remove Issue (✅ Added for My Issues Page)
    // ==========================
    app.delete("/issues/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await issuesCollection.deleteOne(query);
      res.send(result);
    });

    // ==========================
    // 🔸 POST: Add Contribution
    // ==========================
    app.post("/contributions", async (req, res) => {
      const contribution = req.body;
      const result = await contributionsCollection.insertOne(contribution);
      res.send(result);
    });

    // 🔸 GET: Contributions (by email or issueId)
    app.get("/contributions", async (req, res) => {
      const { email, issueId } = req.query;
      let query = {};

      if (email) query = { email };
      else if (issueId) query = { issueId };

      const result = await contributionsCollection.find(query).toArray();
      res.send(result);
    });

    // 🔸 GET: Contributions by Issue ID
    app.get("/contributions/byIssue", async (req, res) => {
      const issueId = req.query.issueId;
      const query = { issueId };
      const result = await contributionsCollection.find(query).toArray();
      res.send(result);
    });
  } catch (err) {
    console.log("❌ Error:", err);
  }
}
run().catch(console.dir);

// 🔹 Server Listen
app.listen(port, () => {
  console.log(`🚀 CleanUpHub Server running on port ${port}`);
});
