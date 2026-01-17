const blog = require('../models/blog');


exports.addblog = async (req, res) => {
    try {
        const newblog = new blog(req.body);
        const savedblog = await newblog.save();
        res.status(201).json(savedblog);
    } catch (error) {
        console.error("Error in addblog:", error);
        res.status(400).json({ message: error.message });
    }
};


exports.getAllBlog = async (req, res) => {
    try {
        console.log("Fetching all blogs...");
        const blogs = await blog.find().sort({ createdAt: -1 });
        console.log(`Successfully fetched ${blogs.length} blogs`);
        res.status(200).json(blogs);
    } catch (error) {
        console.error("Error in getAllBlog:", error);
        res.status(500).json({
            message: "Internal Server Error during fetchBlogs",
            error: error.message
        });
    }
};


exports.updateblog = async (req, res) => {
    try {
        const updatedblog = await blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(updatedblog);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


exports.deleteblog = async (req, res) => {
    try {
        await blog.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'blog deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
