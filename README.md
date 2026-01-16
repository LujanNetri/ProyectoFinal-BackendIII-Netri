# Entrega Final – Programación Backend III

## Autora
María Luján Netri



## Descripción del proyecto

Proyecto backend desarrollado con **Node.js, Express y MongoDB**, que permite la gestión de usuarios, mascotas y adopciones.  


## Documentación Swagger

La API cuenta con documentación interactiva realizada con Swagger.

### Ruta de acceso
http://localhost:8080/api/docs

Desde esta ruta se pueden visualizar y probar todos los endpoints del módulo **Users**.

## Docker

El proyecto fue dockerizado para facilitar su ejecución en cualquier entorno.

### Imagen en Docker Hub

La imagen del proyecto se encuentra publicada en Docker Hub:
https://hub.docker.com/r/lujannetri/adoptions-api

### Ejecución del contenedor

Para ejecutar el proyecto con Docker:

docker run -p 8080:8080 --env-file .env.docker lujannetri/adoptions-api