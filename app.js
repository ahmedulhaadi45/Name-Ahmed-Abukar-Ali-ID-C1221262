const { MongoClient } = require("mongodb");
const client = new MongoClient(
  "mongodb+srv://ahmed:ahmed1234@iq.pjzz0ls.mongodb.net/?appName=IQ"
);

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("University");
    const std = db.collection("stds");
    ``;

    // ---------insert one document---------
    const result = await std.insertOne({
      name: "Sihaam Khaalid",
      age: 21,
      department: "Public Administration",
    });
    console.log("Inserted document with _id:", result.insertedId);

    //    // ---------- insert many documents----------
    const insertManyResult = await std.insertMany([
      { name: "Iqro ahmed", age: 19, department: "Internal medicine" },
      { name: "Juweriyo muse", age: 24, department: "Lab" },
      { name: "Farxiyo", age: 19, department: "Data Science" },
      { name: "Ali Abdi", age: 18, department: "Xamaali" },
      { name: "Geedi ahmed", age: 17, department: "LAW" },
    ]);
    console.log("Inserted many Students1IDs:", insertManyResult.insertedIds);

    // // ---------- update one----------
    const updateOneResult = await std.updateOne(
      { name: "Farxiyo" }, // filter
      { $set: { age: 25 } } // update
    );
    console.log("Updated one document:", updateOneResult.modifiedCount);

    // // // ---------- update many----------
    const updateManyResult = await std.updateMany(
      { department: "LAW" },
      { $set: { department: "Computer application" } }
    );
    console.log("Updated many documents:", updateManyResult.modifiedCount);

    // // // ---------- delete one----------
    const deleteOneResult = await std.deleteOne({ name: "Daadir" });
    console.log("Deleted one document:", deleteOneResult.deletedCount);

    // // // // ---------- delete many ----------
    const delmany = await std.deleteMany({
      department: "Computer Engineering",
    });
    console.log(delmany.deletedCount, "documents deleted.");

    // // // ---------- find all std----------
    const allStudents1 = await std.find().toArray();
    console.log("All std:", allStudents1);

    // // // ---------- find with filter----------
    const filteredStudents1 = await std
      .find({
        age: { $gte: 25 },
      })
      .toArray();
    console.log("std age >=25:", filteredStudents1);

    // // ---------- find with projection----------
    const projectedStudents1 = await std
      .find({}, { projection: { name: 1, department: 1, _id: 0 } })
      .toArray();
    console.log("Projected std (name & departments):", projectedStudents1);
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  } finally {
    await client.close();
  }
}
run();
