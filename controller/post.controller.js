import { StatusCodes } from "http-status-codes"
import prisma from "../config/db.js"

// 👇 BigInt serializer fix (apply globally once)
BigInt.prototype.toJSON = function () {
  return Number(this); // Or `this.toString()` if you want to keep it as a string
};

export const createPost = async (req, res) => {
  try {
    const { user_id, title, description } = req.body

    // Validation
    if (!user_id || !title || !description) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "user_id, title and description are required"
      })
    }

    // Create post in DB
    const newPost = await prisma.post.create({
      data: {
        user_id: Number(user_id),
        title,
        description
      }
    })

    // Response (BigInt will be converted automatically)
    return res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Post created successfully",
      post: newPost
    })
  } catch (error) {
    console.error("❌ Error creating post:", error)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong",
      error: error.message
    })
  }
}
