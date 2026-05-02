import app from '@server';
import { logger } from '@af/shared';
import mongoose from 'mongoose';
import { RedisService } from '@af/services';
import bluebird from 'bluebird';
require('dotenv').config()

const redisService = new RedisService();

redisService.bootstrap();

mongoose.Promise = bluebird;

const mongoPath = process.env.MONGO_PATH || '';

mongoose.connect(mongoPath, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(()=> logger.info('Connected to MongoDB.'))
.catch((err:any)=> logger.error('Error connecting to MongoDB: ' + err.message));

const port = Number(process.env.PORT || 3000)
app.listen(port, ()=>{
    logger.info('AFramework server started on port: ' + port);
});
