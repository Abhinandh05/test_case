import Placement from "./placement.model.js";
import { uploadMediaToS3, deleteMediaFromS3 } from "../utils/s3Media.js";

export const createPlacement = async (req, res) => {
    try {
        const { student_name, designation, lpa } = req.body;
        const files = req.files;

        if (!student_name || !designation || !lpa) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields (name, designation, lpa)",
            });
        }

        let student_image = null;
        let video_url = null;

        if (files?.student_image) {
            const upload = await uploadMediaToS3(
                files.student_image[0].buffer,
                files.student_image[0].mimetype,
                `placement_img_${Date.now()}`
            );
            student_image = upload.url;
        }

        if (files?.video) {
            const upload = await uploadMediaToS3(
                files.video[0].buffer,
                files.video[0].mimetype,
                `placement_vid_${Date.now()}`
            );
            video_url = upload.url;
        }

        const placement = await Placement.create({
            student_name,
            designation,
            lpa,
            student_image,
            video_url,
        });

        res.status(201).json({
            success: true,
            message: "Placement created successfully",
            placement,
        });
    } catch (error) {
        console.error("Create Placement Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to create placement",
        });
    }
};

export const getAllPlacements = async (req, res) => {
    try {
        const placements = await Placement.findAll({
            where: { is_active: true },
            order: [["created_at", "DESC"]],
        });

        res.status(200).json({
            success: true,
            placements,
        });
    } catch (error) {
        console.error("Get Placements Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch placements",
        });
    }
};

export const deletePlacement = async (req, res) => {
    try {
        const { id } = req.params;
        const placement = await Placement.findByPk(id);

        if (!placement) {
            return res.status(404).json({
                success: false,
                message: "Placement not found",
            });
        }

        // Delete files from S3 if they exist
        if (placement.student_image) {
            const key = placement.student_image.split(".com/")[1];
            await deleteMediaFromS3(key);
        }
        if (placement.video_url) {
            const key = placement.video_url.split(".com/")[1];
            await deleteMediaFromS3(key);
        }

        await placement.destroy();

        res.status(200).json({
            success: true,
            message: "Placement deleted successfully",
        });
    } catch (error) {
        console.error("Delete Placement Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to delete placement",
        });
    }
};
