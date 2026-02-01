import User from "../models/user.model.js";
import ConnectionRequest from "../models/connectionRequest.model.js";

export const getSuggestedConnections = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user._id).select("connections");

        // Find users who are not already connected, not blocked, and not the current user
        // Also exclude users who have a pending connection request (sent or received)
        const outboundRequests = await ConnectionRequest.find({ sender: req.user._id });
        const inboundRequests = await ConnectionRequest.find({ recipient: req.user._id });

        const excludedUserIds = [
            req.user._id,
            ...req.user.connections,
            ...req.user.blockedUsers,
            ...outboundRequests.map((req) => req.recipient),
            ...inboundRequests.map((req) => req.sender),
        ];

        const suggestedUser = await User.find({
            _id: { $nin: excludedUserIds },
        })
            .select("name username profilePicture headline")
            .limit(4);

        res.status(200).json(suggestedUser);
    } catch (error) {
        console.error("Error in getSuggestedConnections controller:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const getPublicProfile = async (req, res) => {
    try {
        const user = await User.findOne({ username: req.params.username }).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (error) {
        console.error("Error in getPublicProfile controller:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const allowedFields = [
            "name",
            "username",
            "headline",
            "about",
            "location",
            "profilePicture",
            "bannerImg",
            "skills",
            "experience",
            "education",
        ];

        const updatedData = {};

        for (const field of allowedFields) {
            if (req.body[field]) {
                updatedData[field] = req.body[field];
            }
        }

        // check for profile image and banner image
        if (req.body.profilePicture) {
            const result = await cloudinary.uploader.upload(req.body.profilePicture);
            updatedData.profilePicture = result.secure_url;
        }

        if (req.body.bannerImg) {
            const result = await cloudinary.uploader.upload(req.body.bannerImg);
            updatedData.bannerImg = result.secure_url;
        }

        const user = await User.findByIdAndUpdate(req.user._id, { $set: updatedData }, { new: true }).select(
            "-password"
        );

        res.json(user);
    } catch (error) {
        console.error("Error in updateProfile controller:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const searchUsers = async (req, res) => {
    try {
        const { query } = req.params;
        if (!query) return res.status(400).json({ message: "Query string is required" });

        const users = await User.find(
            { $text: { $search: query } },
            { score: { $meta: "textScore" } }
        )
            .sort({ score: { $meta: "textScore" } })
            .select("name username profilePicture headline")
            .limit(10);

        res.status(200).json(users);
    } catch (error) {
        console.error("Error in searchUsers controller:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const blockUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const myId = req.user._id;

        if (myId.toString() === userId) {
            return res.status(400).json({ message: "You cannot block yourself" });
        }

        const user = await User.findById(myId);
        if (user.blockedUsers.includes(userId)) {
            return res.status(400).json({ message: "User is already blocked" });
        }

        // Add to blockedUsers
        user.blockedUsers.push(userId);

        // Remove from connections if they are connected
        user.connections = user.connections.filter(id => id.toString() !== userId);

        await user.save();

        // Also remove current user from the other user's connections
        await User.findByIdAndUpdate(userId, {
            $pull: { connections: myId }
        });

        // Remove any pending connection requests between them
        await ConnectionRequest.deleteMany({
            $or: [
                { sender: myId, recipient: userId },
                { sender: userId, recipient: myId }
            ]
        });

        res.status(200).json({ message: "User blocked successfully" });
    } catch (error) {
        console.error("Error in blockUser controller:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const unblockUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const myId = req.user._id;

        const user = await User.findById(myId);
        user.blockedUsers = user.blockedUsers.filter(id => id.toString() !== userId);
        await user.save();

        res.status(200).json({ message: "User unblocked successfully" });
    } catch (error) {
        console.error("Error in unblockUser controller:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const getBlockedUsers = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).populate("blockedUsers", "name username profilePicture headline");
        res.status(200).json(user.blockedUsers);
    } catch (error) {
        console.error("Error in getBlockedUsers controller:", error);
        res.status(500).json({ message: "Server error" });
    }
};
