</> Javascript

const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

router.post('/webhook/rcs', controller.handleMassage);

module.exports = router;