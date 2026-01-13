'use strict'

let moongose = require('mongoose')
let app = require('./app')
let port = 3700
moongose.Promise = global.Promise
moongose.connect('mongodb://localhost:27017/Portafolio')
.then(() => {
    console.log("Conexion a base de datos establecida... ")

    //Creación del servicio
    app.listen(port, () =>{
        console.log('Servidor corriendo en puerto:',port)
    })
}).catch(err => console.log(err))