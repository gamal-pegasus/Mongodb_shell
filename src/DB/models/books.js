import { db } from "../db.connection.js";


export const books= await db.createCollection("books", {
  validator: {
    $and: [
      { title: { $type: "string" } },
      { title: { $exists: true } },
      { title: { $ne: "" } },

      { author: { $type: "string" } },
      { author: { $exists: true } },
      { author: { $ne: "" } },

      { year: { $type: "int" } },
      { year: { $exists: true } },

      { genres: { $type: "array" } },
      { genres: { $exists: true } }
    ]
  }

});
  
 await books.createIndex(
  { title: 1 },
  { unique: true, name: "title_index" }
);