import { db } from "../db.connection.js";
 

export const logs=await db.createCollection("logs",{
  capped: true,
  size: 1048576 
});


