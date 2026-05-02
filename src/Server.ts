import express from 'express';
import {Request, Response} from 'express';
import Middlewares from './core/middleware/base/MiddlewareBase';

import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './public/swagger.json';

const app = express();

app.use(Middlewares.configuration);
app.get('/', async (req: Request, res: Response)=>{
    
})
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default app;