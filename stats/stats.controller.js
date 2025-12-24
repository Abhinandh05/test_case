import { User, Course, Lecture, Placement } from "../models/index.js";
import Enquiry from "../enquiry/enquiry.model.js";

export const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalCourses = await Course.count();
        const totalLectures = await Lecture.count();
        const totalPlacements = await Placement.count();

        // Fetch recent items for activity feed
        const recentUsers = await User.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            attributes: ['id', 'name', 'createdAt']
        });

        const recentCourses = await Course.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            attributes: ['id', 'course_title', 'createdAt']
        });

        const recentLectures = await Lecture.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            attributes: ['id', 'lectureTitle', 'createdAt']
        });

        const recentEnquiries = await Enquiry.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            attributes: ['id', 'name', 'createdAt']
        });

        const recentPlacements = await Placement.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']],
            attributes: ['id', 'student_name', 'createdAt']
        });

        // Combine into activities
        const activities = [
            ...recentUsers.map(u => ({ type: 'user', message: `New student registered: ${u.name}`, time: u.createdAt })),
            ...recentCourses.map(c => ({ type: 'course', message: `New course created: ${c.course_title}`, time: c.createdAt })),
            ...recentLectures.map(l => ({ type: 'lecture', message: `New lecture uploaded: ${l.lectureTitle}`, time: l.createdAt })),
            ...recentEnquiries.map(e => ({ type: 'enquiry', message: `New enquiry from ${e.name}`, time: e.createdAt })),
            ...recentPlacements.map(p => ({ type: 'placement', message: `New placement added: ${p.student_name}`, time: p.createdAt }))
        ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 10);

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalCourses,
                totalLectures,
                totalPlacements
            },
            activities
        });
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard statistics"
        });
    }
};
