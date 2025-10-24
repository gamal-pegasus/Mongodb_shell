import { books } from "../../../DB/models/books.js"
import { logs } from "../../../DB/models/logs.js";

//add One Book 
export const addOneBookService=async(req,res)=>{
  try{
     const{title,author,year,genres}=req.body
     
     const checkTitle=await books.findOne({title})
     if (checkTitle) {
       return  res.status(409).json({ message: 'Book already exists', book: checkTitle });
     }
    const newBook=await books.insertOne({title,author,year,genres})
   if (newBook) {
        return res.status(201).json({message:'insert successfully',newBook})
    
   }
  }catch(error){
   console.log('errrr',error);
  
     return res.status(500).json({ message: "Error inserting book", error });

  }
};
//add Many Book
export const addManyBook=async(req,res)=>{

  try{
    const booksArray =req.body;
    if (!Array.isArray(booksArray) || booksArray.length === 0) {
      return res.status(400).json({ message: "Books array is required" });
    }

   const result =await books.insertMany(booksArray, { ordered:false })
   return res.status(201).json({
   message: "Books inserted successfully",
   insertedCount: result.insertedCount,
   insertedIds: result.insertedIds,
   });

  }catch(err){
    return res.status(500).json({ message: "Error inserting book", err });


  }


};
// Update year by title
export const bookUpdateService=async(req,res)=>{
  try{
    
       const{title,year}=req.body
     
     const checkBook=await books.findOne({title})
     if (!checkBook) {
      return res.status(409).json({message:'Title Not found'})
      
     }
     
     const result=await books.updateOne(
     { title },
     { $set: { year} },
     { upsert: false },
);
console.log(result);
   if(!result.modifiedCount){
    return res.status(200).json({message:"No changes applied, the value is already the same"})
   }

     return res.status(200).json({message:'book update successfully',  matched: result.matchedCount,
  modified: result.modifiedCount});
  }catch(err){
    return res.status(500).json({message:'internal server error',err})
  }

 };
 //cearch by title
export const cearchByTitleService=async(req,res)=>{
try{
    const {title}=req.body;
  const cearch=await books.findOne({title})
  if (!cearch) {
    return res.status(409).json({message:'Title Not found'})

  }
  return res.status(200).json({message:'successfully',data:cearch})
}catch(err){
return res.status(500).json({message:'internal server error',err})
}
 };
 //Search by years
export const SearchByYearsService=async(req,res)=>{
  const {gaterThan,lessThan}=req.body
  const result=await books.find({
    year: { $gte:gaterThan , $lte:lessThan}
  }).toArray()
    if (result.length === 0) {
      return res.status(404).json({ message: "No books found in this range" });
    }
      return res.status(200).json({
      message: `Books between ${gaterThan} and ${lessThan}`,
      data: result,
    });


 };
 //search by genres
export const searchByGenres=async(req,res)=>{
 try{
   const {genres}=req.body 
  const result=await books.find({ genres: { $in: [...genres] } }).toArray();
if(result.length==0)return res.status(409).json({message:'No books found with genre'}) 
 return res.status(200).json({ message: "Books found",count:result.length, data: result });
 }catch(err){
  res.status(500).json({message:'Internal Server Error',err})
 }

 };
//  get sorted by year
export const sortByYearService=async(req,res)=>{
  try{
     const result=await books.find().sort({year:-1}).skip(2).limit(3).toArray();
   if (result.length === 0) {
      return res.status(404).json({ message: "No books found" });
    };
      return res.status(200).json({
      message: "Books sorted by year (descending)",
      data: result
    });
  
  }catch(err){
    return res.status(500).json({message:'internal server error',err})

  }
 
};

//Q (13) {  year: { $type: "int" }} 

// not include any of the genres
export const notIncludeService=async(req,res)=>{
try{
    const{genres}=req.body;
  const result=await books.find({
    genres:{$nin:[...genres]}
  }).toArray()
  if (result.length==0) {
   return res.status(409).json({message:'No books found'})
    
  }
   return res.status(200).json({message:'successfully',result})


}catch(err){
 return res.status(500).json({message:'Internal Server Error'})
}
};
//Delete Old Book
export const deleteOldBooks = async (req, res) => {
  try {
    const{leesThanYear}=req.body
    const result = await books.deleteMany({ year: { $lt:leesThanYear } });

    if (result.deletedCount > 0) {
      res.status(200).json({
        message: "Old books deleted successfully",
        deletedCount: result.deletedCount
      });
    } else {
      res.status(404).json({
        message: "No books found before year 2000"
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Error deleting books", error });
  }
};
//  after year  2000
export const afterYear=async(req,res)=>{
 try{
   const{year}=req.body
  const result=await books.aggregate([
    {$match:{ year: { $gt: year }}},
     { $sort: { year: -1 } },
  {   $project: {                            
      title: 1,
      author: 1,
      year: 1,
      _id: 0                              
  }}
  ]).toArray()
  
    if (result.length === 0) {
      return res.status(404).json({ message: `No books found after year ${year}` });
    }
  return res.status(200).json({message:'successfully',data:result})
 }catch(err){
  return res.status(500).json({message:'internal server error',})
 }

};
//unwindGenres
export const unwindGenres=async(req,res)=>{
  try {
    const result = await books.aggregate([
      { $unwind: "$genres" },
      { $sort: { title: -1 } },
      { $project: { _id: 1,title: 1, genres: 1}}
    ]).toArray();
    if(result.length==0){
      res.status(400).json({message:'Genres Not Found'})
    }
    return res.json({ message: "Genres unwound successfully", data: result });
  } catch (error) {
    return res.status(500).json({ message: "Error", error: error.message });
  }
};
// join Books Logs 
export const joinBooksLogs =async(req,res)=>{
    try {
     const result = await logs.aggregate([
      {
        $lookup: {
          from: "books",               
          localField: "bookId",        
          foreignField: "_id",        
          as: "book_details"           
        }
      },
      {
        $unwind: "$book_details"      
      },
      {
        $project: {_id: 0,action: 1,createdAt:1,book_details: {
            title: "$book_details.title",
            author: "$book_details.author",
            year: "$book_details.year"
          }
        }
      }
    ]).toArray();

    if (result.length === 0) {
      return res.status(404).json({ message: "No logs found" });
    }


    return res.json({ message: "Success", data: result });
  } catch (error) {
    return res.status(500).json({ message: "Error", error: error.message });
  }

}





