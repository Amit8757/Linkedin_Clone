import express from "express";
import { protectRoute } from "../middlewares/auth.middleware.js";
import {
    acceptConnectionRequest,
    getConnectionRequests,
    getConnectionStatus,
    getUserConnections,
    rejectConnectionRequest,
    removeConnection,
    sendConnectionRequest,
} from "../controllers/connection.controller.js";

const router = express.Router();

router.post("/request/:userId", protectRoute, sendConnectionRequest);
router.put("/accept/:requestId", protectRoute, acceptConnectionRequest);
router.put("/reject/:requestId", protectRoute, rejectConnectionRequest);
// get all pending connection requests for the current user
router.get("/requests", protectRoute, getConnectionRequests);
// get all connections of the current user
router.get("/", protectRoute, getUserConnections);
router.delete("/:userId", protectRoute, removeConnection);
router.get("/status/:userId", protectRoute, getConnectionStatus);

export default router;
