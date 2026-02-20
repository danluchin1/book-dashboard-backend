import { Request, Response } from "express";
import { createUserOrUpdate } from "services/userService";

export const syncUser = async (req: Request, res: Response) => {
    const { uid, email } = req.user!;

    try{
        const user = await createUserOrUpdate(uid, email!);
        return res.status(200).json({
            message: "User synced successfully",
            user
        });
    }catch (err) {
        console.error("Sync error: ", err);
        return res.status(500).json({ message: "Internal server error during sync" });
    }
};