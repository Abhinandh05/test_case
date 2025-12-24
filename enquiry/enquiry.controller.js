import { Op } from "sequelize";
import Enquiry from "./enquiry.model.js";

/**
 * @desc    Submit a new enquiry
 * @route   POST /api/v1/enquiry
 * @access  Public
 */
export const submitEnquiry = async (req, res) => {
    try {
        const { name, phoneNumber } = req.body;

        // Validate required fields
        if (!name || !phoneNumber) {
            return res.status(400).json({
                success: false,
                message: "Name and phone number are required",
            });
        }

        // Create new enquiry
        const enquiry = await Enquiry.create({
            name: name.trim(),
            phoneNumber: phoneNumber.trim(),
        });

        return res.status(201).json({
            success: true,
            message: "Enquiry submitted successfully! We will contact you soon.",
            data: {
                id: enquiry.id,
                name: enquiry.name,
                phoneNumber: enquiry.phoneNumber,
                createdAt: enquiry.createdAt,
            },
        });
    } catch (error) {
        console.error("Error submitting enquiry:", error);

        // Handle validation errors
        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: error.errors[0].message || "Validation error",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to submit enquiry. Please try again later.",
        });
    }
};

/**
 * @desc    Get all enquiries (Admin only)
 * @route   GET /api/v1/enquiry
 * @access  Private/Admin
 */
export const getAllEnquiries = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;

        // Build query filters
        const whereClause = {};
        if (status) {
            whereClause.status = status;
        }

        // Calculate pagination
        const offset = (page - 1) * limit;

        // Fetch enquiries with pagination
        const { count, rows: enquiries } = await Enquiry.findAndCountAll({
            where: whereClause,
            order: [["createdAt", "DESC"]],
            limit: parseInt(limit),
            offset: parseInt(offset),
        });

        return res.status(200).json({
            success: true,
            message: "Enquiries fetched successfully",
            data: {
                enquiries,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit),
                },
            },
        });
    } catch (error) {
        console.error("Error fetching enquiries:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch enquiries",
        });
    }
};

/**
 * @desc    Get single enquiry by ID (Admin only)
 * @route   GET /api/v1/enquiry/:id
 * @access  Private/Admin
 */
export const getEnquiryById = async (req, res) => {
    try {
        const { id } = req.params;

        const enquiry = await Enquiry.findByPk(id);

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Enquiry fetched successfully",
            data: enquiry,
        });
    } catch (error) {
        console.error("Error fetching enquiry:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch enquiry",
        });
    }
};

/**
 * @desc    Update enquiry status and notes (Admin only)
 * @route   PUT /api/v1/enquiry/:id
 * @access  Private/Admin
 */
export const updateEnquiry = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, notes } = req.body;

        const enquiry = await Enquiry.findByPk(id);

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found",
            });
        }

        // Update fields
        if (status) enquiry.status = status;
        if (notes !== undefined) enquiry.notes = notes;

        await enquiry.save();

        return res.status(200).json({
            success: true,
            message: "Enquiry updated successfully",
            data: enquiry,
        });
    } catch (error) {
        console.error("Error updating enquiry:", error);

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                success: false,
                message: error.errors[0].message || "Validation error",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update enquiry",
        });
    }
};

/**
 * @desc    Delete enquiry (Admin only)
 * @route   DELETE /api/v1/enquiry/:id
 * @access  Private/Admin
 */
export const deleteEnquiry = async (req, res) => {
    try {
        const { id } = req.params;

        const enquiry = await Enquiry.findByPk(id);

        if (!enquiry) {
            return res.status(404).json({
                success: false,
                message: "Enquiry not found",
            });
        }

        await enquiry.destroy();

        return res.status(200).json({
            success: true,
            message: "Enquiry deleted successfully",
        });
    } catch (error) {
        console.error("Error deleting enquiry:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to delete enquiry",
        });
    }
};

/**
 * @desc    Get enquiry statistics (Admin only)
 * @route   GET /api/v1/enquiry/stats
 * @access  Private/Admin
 */
export const getEnquiryStats = async (req, res) => {
    try {
        const totalEnquiries = await Enquiry.count();
        const pendingEnquiries = await Enquiry.count({ where: { status: "pending" } });
        const contactedEnquiries = await Enquiry.count({ where: { status: "contacted" } });
        const convertedEnquiries = await Enquiry.count({ where: { status: "converted" } });
        const rejectedEnquiries = await Enquiry.count({ where: { status: "rejected" } });

        return res.status(200).json({
            success: true,
            message: "Enquiry statistics fetched successfully",
            data: {
                total: totalEnquiries,
                pending: pendingEnquiries,
                contacted: contactedEnquiries,
                converted: convertedEnquiries,
                rejected: rejectedEnquiries,
            },
        });
    } catch (error) {
        console.error("Error fetching enquiry stats:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch enquiry statistics",
        });
    }
};
/**
 * @desc    Get enquiry trend data for the last 7 days (Admin/Sales only)
 * @route   GET /api/v1/enquiry/trend
 * @access  Private/Admin
 */
export const getEnquiryTrend = async (req, res) => {
    try {
        const { Sequelize } = Enquiry;
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const trend = await Enquiry.findAll({
            where: {
                updatedAt: {
                    [Op.gte]: sevenDaysAgo
                }
            },
            attributes: [
                [Sequelize.fn('DATE', Sequelize.col('updatedAt')), 'date'],
                [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
            ],
            group: [Sequelize.fn('DATE', Sequelize.col('updatedAt'))],
            order: [[Sequelize.fn('DATE', Sequelize.col('updatedAt')), 'ASC']],
            raw: true
        });

        // Fill in missing days with 0
        const formattedTrend = [];
        let todayCount = 0;
        let yesterdayCount = 0;

        for (let i = 0; i < 7; i++) {
            const date = new Date(sevenDaysAgo);
            date.setDate(date.getDate() + i);
            const dateStr = date.toISOString().split('T')[0];

            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });

            const match = trend.find(t => t.date === dateStr);
            const count = match ? parseInt(match.count) : 0;

            formattedTrend.push({
                name: dayName,
                value: count,
                fullDate: dateStr
            });

            if (i === 6) todayCount = count;
            if (i === 5) yesterdayCount = count;
        }

        // Calculate growth percentage
        let growth = 0;
        if (yesterdayCount > 0) {
            growth = ((todayCount - yesterdayCount) / yesterdayCount) * 100;
        } else if (todayCount > 0) {
            growth = 100;
        }

        return res.status(200).json({
            success: true,
            message: "Enquiry trend fetched successfully",
            data: formattedTrend,
            metrics: {
                today: todayCount,
                yesterday: yesterdayCount,
                growth: growth.toFixed(1)
            }
        });
    } catch (error) {
        console.error("Error fetching enquiry trend:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to fetch enquiry trend",
        });
    }
};
