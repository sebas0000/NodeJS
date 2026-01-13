'use strict'

let express = require('express');
let bodyparser = require('body-parser');

let app = express();
let project_routes = require('./routes/project');

//ARCHIVOS RUTAS

//MIDDLEWARES
app.use(bodyparser.urlencoded({extended:false}));
app.use(bodyparser.json());

//CORS

//RUTAS
app.use('/api',project_routes)
//EXPORTAR
module.exports = app;