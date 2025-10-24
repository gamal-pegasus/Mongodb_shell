import { books } from "../../../DB/models/books.js";
import { logs } from "../../../DB/models/logs.js";
import { ObjectId } from "mongodb";

export const addLog = async (req, res) => {
  try {
    const { action } = req.body;
    const { bookId } = req.params;

    const checkId = await books.findOne({ _id: new ObjectId(bookId) });

    if (!checkId) {
      return res.status(409).json({ message: " Book Id Not found" });
    }
    const result = await logs.updateOne(
      { bookId: new ObjectId(bookId) },
      {
        $set: {
          action,
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );
    console.log(result);

    if (result.upsertedId == null) {
      return res
        .status(200).json({ message: "Log updated successfully", result });
    }
    return res.status(201).json({
      message: "Log inserted successfully",
      result: {
        acknowledged: true,
        insertedId: result.upsertedId,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Internal Server Error", err });
  }
};
