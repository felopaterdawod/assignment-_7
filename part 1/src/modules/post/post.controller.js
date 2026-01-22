import { Router } from "express";
import postService from './post.service.js';
const router = Router()


router.post('/',postService.createPost)
router.delete('/:id',postService.deletePost)
router.get('/details',postService.getPostDetails)
router.get('/comment-count',postService.getCommentCountPerPost)


export default router