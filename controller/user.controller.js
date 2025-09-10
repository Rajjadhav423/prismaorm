import {
  ReasonPhrases,
  StatusCodes,
  getReasonPhrase,
  getStatusCode,
} from 'http-status-codes';
import prisma from "../config/db.js";

export const createuser = async (req, res) => {
  const { name, email, password } = req.body
  const user = {
    name: name,
    email: email,
    password: password
  }
  const findUser = await prisma.user.findUnique({
    where: {
      email
    }
  })
  if (findUser) {
    return res.status(400).json({ message: "user already exist", user: findUser });
  }
  const newUser = await prisma.user.create({ data: user })

  return res.status(200).json({
    success: true,
    message: "user is created",
    user: newUser
  })
}


export const updateUser = async (req, res) => {
  const { name, email, password } = req.body
  const user = {
    email: email,
    name: name,
    password: password
  }
  const isExist = await prisma.user.findUnique({
    where: {
      email
    }
  })

  if (!isExist) {
    return res.status(400).json({
      sucess: false,
      message: "user doesn't exist"
    })
  }

  const updatedUser = await prisma.user.update({
    where: { id: isExist.id },
    data: { name: name, email: email, password: password }
  })
  console.log("user is ", updatedUser)
  return res.status(200).json({
    success: true,
    message: "user updated successfully",
    user: updateUser
  })
}
export const fetchAllUser = async (req, res) => {
  try {
    const users = await prisma.user.findMany()
    console.log("users:", users)

    if (!users || users.length === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "db is empty"
      })
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "users fetched successfully",
      users
    })
  } catch (error) {
    console.error(error)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "something went wrong",
      error: error.message
    })
  }
}

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params
    console.log('id is', id)

    const user = await prisma.user.findUnique({
      where: { id: Number(id) }
    })

    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "User not found"
      })
    }

    const deletedUser = await prisma.user.delete({
      where: { id: Number(id) }
    })

    console.log("deleted user is", deletedUser)

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "User deleted successfully",
      user: deletedUser
    })
  } catch (error) {
    console.error(error)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Something went wrong",
      error: error.message
    })
  }
}
