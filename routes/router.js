const express = require('express');
const router = express.Router();

const { getAmbiente } = require('../app/Controllers/EnvironmentController');

router.get('/ambiente', getAmbiente);

module.exports = router;