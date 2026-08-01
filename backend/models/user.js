import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      import: true,
    },
    email: {
      type: String,
      import: true,
      unique: true,
    },
    password: {
      type: String,
      import: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;