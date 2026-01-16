export const info = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Adoption',
      version: '1.0.0',
      description: 'API desarrollada con Node, Express y MongoDB'
    },
    servers: [
      {
        url: 'http://localhost:8080/api'
      }
    ]
  },
  apis: ['./src/docs/*.yml']
}
