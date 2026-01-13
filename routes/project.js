'use strict'

const express = require('express')
let ProjectController = require('../Controllers/project');

let router = express.Router()

router.get('/home',ProjectController.home);
router.get('/test',ProjectController.test);
router.post('/save-project',ProjectController.saveProject);
router.get('/project/:id',ProjectController.getProject);
router.get('/project',ProjectController.getProjects);
router.put('/project/:id',ProjectController.updateProject);
router.delete('/project/:id',ProjectController.deleteProject);
router.post('/upload-image/:id',ProjectController.uploadImage);
module.exports = router