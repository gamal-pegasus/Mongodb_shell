import { MongoClient }  from 'mongodb';


const client = new MongoClient('mongodb://localhost:27017');

 export const db=client.db('assMongoShell');


 export const dbConnection=async ()=>{
try{
    await client.connect()

  console.log('DB CONNECTION SUCCESSFLLY');
  
}catch(err){
    console.log('DB CONNECTION FAIL',err);
    
}
 };
