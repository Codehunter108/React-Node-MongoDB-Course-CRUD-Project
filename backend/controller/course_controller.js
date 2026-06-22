const Course = require('../module/course_module');

const createCourse = async (req, res) => {
    try {
        const { course_name, instructor, category, duration, level, thumbnail } = req.body;

        if (!course_name || !instructor || !category) {
            return res.status(400).json({ message: 'Course name, instructor, and category are required' });
        }

        const course = new Course({ course_name, instructor, category, duration, level, thumbnail });
        await course.save();

        return res.status(201).json({ message: 'Course created successfully', course });
    } catch (error) {
        console.error('Create course error:', error);
        return res.status(500).json({ message: 'Server error while creating course' });
    }
};

const getCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        return res.json(courses);
    } catch (error) {
        console.error('Get courses error:', error);
        return res.status(500).json({ message: 'Server error while fetching courses' });
    }
};

const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        return res.json(course);
    } catch (error) {
        console.error('Get course by id error:', error);
        return res.status(500).json({ message: 'Server error while fetching course' });
    }
};

const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const updatedCourse = await Course.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
        if (!updatedCourse) {
            return res.status(404).json({ message: 'Course not found' });
        }

        return res.json({ message: 'Course updated successfully', course: updatedCourse });
    } catch (error) {
        console.error('Update course error:', error);
        return res.status(500).json({ message: 'Server error while updating course' });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCourse = await Course.findByIdAndDelete(id);

        if (!deletedCourse) {
            return res.status(404).json({ message: 'Course not found' });
        }

        return res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        console.error('Delete course error:', error);
        return res.status(500).json({ message: 'Server error while deleting course' });
    }
};

module.exports = {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};

