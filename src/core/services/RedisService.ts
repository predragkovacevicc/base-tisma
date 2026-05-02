import redis from 'redis';
import { logger } from '@af/shared';
import { IRedisService } from './interfaces/IRedisService';

class RedisService implements IRedisService {
    private client: redis.RedisClient

    constructor(){
        this.client = redis.createClient({
            host: process.env.REDIS_HOST
        });
    }

    bootstrap(){
        this.client.on('error', (err: any)=> {
            logger.error(`Error starting redis: ${err.message}`);
        });

        this.client.on('connect', ()=>{
            logger.info('Connected to redis.');
        })
    }

    get(key: string): any {
        return this.client.get(key, (value)=>{
            return value;
        });
    }

    set(key: string, value: any){
        this.client.set(key, value);
    }
}

Object.seal(RedisService);
export = RedisService;