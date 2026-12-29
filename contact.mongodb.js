// MongoDB checkpoint: run these commands in mongosh or MongoDB for VS Code

// Create the database (it is really created when the first data is saved)
use("contact");

// Create the collection
db.createCollection("contactlist");

// Insert the documents. Alex and Denzel have no email.
db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
]);

// 1. Display all of the contacts
db.contactlist.find();

// 2. Display one person using the ID.
// The inner query gets Ben's _id, because MongoDB creates a new _id on each insert.
db.contactlist.findOne({ _id: db.contactlist.findOne({ lastName: "Ben" })._id });

// 3. Display the contacts with an age > 18 ($gt = greater than)
db.contactlist.find({ age: { $gt: 18 } });

// 4. Age > 18 and a name containing "ah".
// /ah/i is a regular expression, "i" ignores upper and lower case.
// The result is empty: no contact in this list has "ah" in the name.
db.contactlist.find({
  age: { $gt: 18 },
  $or: [{ firstName: /ah/i }, { lastName: /ah/i }]
});

// 5. Change "Kefi Seif" to "Kefi Anis".
// $set changes only this field and keeps the others.
db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
);

// 6. Delete the contacts aged under 5 ($lt = less than)
db.contactlist.deleteMany({ age: { $lt: 5 } });

// 7. Display all of the contacts again
db.contactlist.find();
