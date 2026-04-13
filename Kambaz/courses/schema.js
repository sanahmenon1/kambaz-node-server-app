import mongoose from "mongoose";
import moduleSchema from "../modules/schema.js";

const courseSchema = new mongoose.Schema(
  {
    _id: String,
    name: String,
    number: String,
    credits: Number,
    description: String,
    image: String,
    startDate: String,
    endDate: String,
    department: String,
    author: String,
    modules: [moduleSchema],
  },
  { collection: "courses" }
);

export default courseSchema;
