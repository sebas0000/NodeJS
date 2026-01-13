'use strict'
const Project = require('../models/project')
const fs = require('fs')
let controller = {
    home: function(req,res){
        return res.status(200).send({
            message: 'Estoy en home'
        })
    },
    test: function(req,res){
        return res.status(200).send({
            message:"Estoy en test controller"
        })
    },
    saveProject: async function(req,res){
        let project = new Project() 
        let params = req.body;
        
        project.name = params.name
        project.description = params.description
        project.category = params.category
        project.year = params.year
        project.langs = params.langs
        project.image = null
        try{
            const projectStored = await project.save();
            if (!projectStored) {
                return res.status(404).send({ message: "No se ha podido guardar el documento" });
            }
            return res.status(200).send({ project: projectStored });
        } catch (err) {
            return res.status(500).send({ message: "Error al guardar documento" });
        }
    },
    getProject: async function(req,res){
        try {
            const project = await Project.findById(req.params.id)

            if(!project) return res.status(404).send({ message: 'El proyecto no existe' })
            
            return res.status(200).send({ project })

        }catch(err){
            return res.status(500).send({ message: "Error al obtener proyecto" });
        }
    },
    getProjects: async function(req,res){
        try{
            const projects = await Project.find({}) //se puede hacer un where dentro del find o usar .sort para ordenar
            if(!projects) return res.status(404).send({ message: 'No existen proyectos' })
            
            return res.status(200).send({ projects })
        }catch(err){
            return res.status(500).send({ message: "Error al obtener proyectos" })
        }
    },
    updateProject: async function(req,res){
        try{
            const projectUpdated = await Project.findByIdAndUpdate(req.params.id,req.body,{new:true})
            
            if(!projectUpdated) return res.status(404).send({ message: 'No se encontro el proyecto para actualizar' })
            
            return res.status(200).send({ project: projectUpdated })

        }catch(err){
            return res.status(500).send({ message: "Error al actualizar el proyecto" })

        }
    },
    deleteProject: async function(req,res) {
        try{
            const projectDeleted = await Project.findByIdAndDelete(req.params.id)

            if(!projectDeleted) return res.status(404).send({ message: 'No se encontro el proyecto para eliminar' })
            
            return res.status(200).send({ project: projectDeleted })
        }catch(err){
            return res.status(500).send({ message: "Error al eliminar el proyecto" })
        }     
    },
    uploadImage: async function (req,res) {
        try{
            if(req.files){
                let filePath = req.files.image.path
                let fileName = filePath.split('\\')[1]
                let fileExt = fileName.split('.')[1]

                const projectUpdated = await Project.findByIdAndUpdate(req.params.id,{image: fileName},{new:true})

                if(!projectUpdated) return res.status(404).send({ message: 'no se encontro el id del proyecto para actualizar la imagen' })
                
                if(fileExt != 'png' && fileExt != 'jpg' && fileExt != 'jpeg' && fileExt != 'gif'){ 
                    fs.unlink(filePath =>{
                        return res.status(300).send({ message: 'La extension no es valida' })
                    })
                }else{
                    return res.status(200).send({
                    project: projectUpdated
                    })
                }

                
            }
        }catch(err){
            return res.status(500).send({ message: "Error al subir la imagen" })
        }
    }
}

module.exports = controller