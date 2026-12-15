import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    slug: {
      type: String,
      lowercase: true,
      required: true,
      unique: true,
    },
    description: {
      type: String,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    tag: {
      type: String,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ["draft", "published", "private"],
      default: "draft",
    },
    postImage: {
      url: String,
      public_id: String,
    },
    seoTitle:{
        type: String,
    },
    seoDescription:{
        type: String,
    }
  },
  { timestamps: true }
);

const Post = mongoose.model("Post",postSchema)

export default Post;