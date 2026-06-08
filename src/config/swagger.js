const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'La Ciudoteca API',
            version: '1.0.0',
            description: 'API REST para gestión de ciudades y lugares de interés',
        },
        servers: [{ url: 'http://localhost:3000/api' }],
        components: {
            schemas: {
                Ciudad: {
                    type: 'object',
                    required: ['name', 'country', 'coordinates', 'timestamp', 'habitants', 'image'],
                    properties: {
                        id: { type: 'integer' },
                        name: { type: 'string' },
                        country: { type: 'string' },
                        description: { type: 'string', nullable: true },
                        coordinates: {
                            type: 'object',
                            properties: {
                                lat: { type: 'number' },
                                lng: { type: 'number' },
                            },
                            required: ['lat', 'lng'],
                        },
                        timestamp: { type: 'integer' },
                        habitants: { type: 'integer' },
                        image: { type: 'string' },
                    },
                },
                Lugar: {
                    type: 'object',
                    required: ['name', 'coordinates', 'timestamp', 'ciudad_id'],
                    properties: {
                        id: { type: 'integer' },
                        name: { type: 'string' },
                        description: { type: 'string', nullable: true },
                        coordinates: {
                            type: 'object',
                            properties: {
                                lat: { type: 'number' },
                                lng: { type: 'number' },
                            },
                            required: ['lat', 'lng'],
                        },
                        timestamp: { type: 'integer' },
                        ciudad_id: { type: 'integer' },
                    },
                },
                Pagination: {
                    type: 'object',
                    properties: {
                        total: { type: 'integer' },
                        page: { type: 'integer' },
                        limit: { type: 'integer' },
                        pages: { type: 'integer' },
                    },
                },
            },
        },
        paths: {
            '/ciudades': {
                get: {
                    summary: 'Obtener todas las ciudades (paginado, sin lugares)',
                    tags: ['Ciudades'],
                    parameters: [
                        { in: 'query', name: 'page', schema: { type: 'integer', default: 1 } },
                        { in: 'query', name: 'limit', schema: { type: 'integer', default: 10 } },
                    ],
                    responses: { 200: { description: 'Lista paginada de ciudades' } },
                },
                post: {
                    summary: 'Crear una ciudad',
                    tags: ['Ciudades'],
                    requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Ciudad' } } } },
                    responses: { 201: { description: 'Ciudad creada' } },
                },
            },
            '/ciudades/{id}': {
                get: {
                    summary: 'Obtener una ciudad con sus lugares',
                    tags: ['Ciudades'],
                    parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
                    responses: { 200: { description: 'Ciudad con lugares' }, 404: { description: 'No encontrada' } },
                },
                put: {
                    summary: 'Modificar una ciudad',
                    tags: ['Ciudades'],
                    parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
                    requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Ciudad' } } } },
                    responses: { 200: { description: 'Ciudad actualizada' }, 404: { description: 'No encontrada' } },
                },
                delete: {
                    summary: 'Eliminar una ciudad',
                    tags: ['Ciudades'],
                    parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
                    responses: { 200: { description: 'Ciudad eliminada' }, 404: { description: 'No encontrada' } },
                },
            },
            '/lugares/ciudad/{ciudad_id}': {
                get: {
                    summary: 'Obtener lugares de una ciudad (paginado)',
                    tags: ['Lugares'],
                    parameters: [
                        { in: 'path', name: 'ciudad_id', required: true, schema: { type: 'integer' } },
                        { in: 'query', name: 'page', schema: { type: 'integer', default: 1 } },
                        { in: 'query', name: 'limit', schema: { type: 'integer', default: 10 } },
                    ],
                    responses: { 200: { description: 'Lista paginada de lugares' } },
                },
            },
            '/lugares': {
                post: {
                    summary: 'Crear un lugar',
                    tags: ['Lugares'],
                    requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Lugar' } } } },
                    responses: { 201: { description: 'Lugar creado' } },
                },
            },
            '/lugares/{id}': {
                get: {
                    summary: 'Obtener un lugar',
                    tags: ['Lugares'],
                    parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
                    responses: { 200: { description: 'Lugar encontrado' }, 404: { description: 'No encontrado' } },
                },
                put: {
                    summary: 'Modificar un lugar',
                    tags: ['Lugares'],
                    parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
                    requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Lugar' } } } },
                    responses: { 200: { description: 'Lugar actualizado' }, 404: { description: 'No encontrado' } },
                },
                delete: {
                    summary: 'Eliminar un lugar',
                    tags: ['Lugares'],
                    parameters: [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }],
                    responses: { 200: { description: 'Lugar eliminado' }, 404: { description: 'No encontrado' } },
                },
            },
        },
    },
    apis: [],
};

module.exports = swaggerJsdoc(options);