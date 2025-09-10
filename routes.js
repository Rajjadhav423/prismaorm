import { createPost } from './controller/post.controller.js'
import { createuser,updateUser,fetchAllUser,deleteUser } from './controller/user.controller.js'

import express from 'express'
const router = express.Router()

router.get('/', (req, res) => {
  res.send("hello")
})

router.post('/createuser', createuser)
router.post('/updateuser', updateUser)
router.get('/getalluser',fetchAllUser)
router.delete('/deleteuser/:id',deleteUser)
router.post('/createpost',createPost)
export default router