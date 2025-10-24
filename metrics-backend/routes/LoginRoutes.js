const express = require('express');
const { loginUser, getAllUsers, addUser, deleteUser } = require('../controllers/LoginController');
const { authenticateJWT } = require('../middleware/jwtAuth');

const router = express.Router();

router.post('/login', loginUser);
router.get('/credentials', authenticateJWT, getAllUsers);
router.put('/addUser', authenticateJWT, addUser);
router.delete('/delete', authenticateJWT, deleteUser);

module.exports = router;