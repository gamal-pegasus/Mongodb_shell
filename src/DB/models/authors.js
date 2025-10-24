import { db } from "../db.connection.js";


 export const author=await db.createCollection("authers",{
    validator:{
        $and:[
            {name:{$type:'string'}},
            { name: { $exists: true }},
            { nationality: { $type: "string" } },
            { nationality: { $exists: true } },



        ]
    }
})