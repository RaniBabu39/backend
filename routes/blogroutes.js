const express = require('express');
const router = express.Router();
const blogController = require('../controllers/BlogController');

router.post('/add', blogController.addblog);
router.get('/all', blogController.getAllBlog);
router.put('/update/:id', blogController.updateblog);
router.delete('/delete/:id', blogController.deleteblog);

module.exports = router;
