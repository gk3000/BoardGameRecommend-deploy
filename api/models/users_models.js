import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
  },
  { strictQuery: false },
);

// const gameSchema =

export default mongoose.model("users", userSchema);
