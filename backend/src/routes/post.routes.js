import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import {
    createPost,
    deletePost,
    getFeedPosts,
    getPostById,
    likePost,
    createComment,
} from "../controllers/post.controller.js";

const router = express.Router();

router.get("/", protectRoute, getFeedPosts);
router.post("/create", protectRoute, createPost);
router.delete("/delete/:id", protectRoute, deletePost);
router.get("/:id", protectRoute, getPostById);
router.post("/:id/like", protectRoute, likePost);
router.post("/:id/comment", protectRoute, createComment);

export default router;
