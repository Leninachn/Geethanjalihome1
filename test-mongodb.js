const { MongoClient } = require("mongodb");

require("dotenv").config({
  path: ".env.local",
});

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("❌ MONGODB_URI is missing");
  process.exit(1);
}

console.log("MONGODB_URI found");
console.log("Starts with mongodb+srv://:", uri.startsWith("mongodb+srv://"));

const client = new MongoClient(uri);

async function test() {
  try {
    console.log("Connecting to MongoDB Atlas...");

    await client.connect();

    console.log("✅ MongoDB connection successful!");

    const db = client.db("geethanjaliHomes");

    await db.command({ ping: 1 });

    console.log("✅ MongoDB ping successful!");

    console.log("Database:", db.databaseName);

    const collections = await db
      .listCollections()
      .toArray();

    console.log(
      "Collections:",
      collections.map((c) => c.name)
    );

  } catch (error) {
    console.error("❌ MongoDB connection failed");
    console.error("Name:", error.name);
    console.error("Message:", error.message);
    console.error("Code:", error.code);
  } finally {
    await client.close();
  }
}

test();