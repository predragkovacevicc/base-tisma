import { Player, Item, SpinWheel, League, Administrator } from '@models';
import * as seedObjects from '@seed';
import { logger } from '@af/shared';

function seed (): Promise<void> {
    return new Promise((resolve, reject) =>{
        Promise.all([
            Administrator.remove({}),
            Player.remove({}),
            Item.remove({}),
            SpinWheel.remove({}),
            League.remove({})
        ])
        .then(()=>{
            seedObjects.administrators.forEach(admin =>{
                Administrator.create(admin)
                .then(_admin => logger.info('Created admin: ', _admin));
            });
            
            seedObjects.items.forEach(item =>{
                Item.create(item)
                .then(_item => logger.info('Created item: ', _item));
            });
            
            seedObjects.spinWheels.forEach(spinWheel =>{
                SpinWheel.create(spinWheel)
                .then(_spinWheel => logger.info('Created Spin Wheel: ', _spinWheel));
            });
            
            seedObjects.leagues.forEach(league =>{
                League.create(league)
                .then(_league => logger.info('Created league: ', _league));
            });

            seedObjects.players.forEach(player =>{
                Player.create(player)
                .then(_player => logger.info('Created player: ', _player));
            });
        })
        .then(()=> resolve());
    });
}

import mongoose from 'mongoose';
require('dotenv').config()

const mongoPath = process.env.MONGO_PATH || '';
mongoose.connect(mongoPath, {
    useNewUrlParser: true, 
    useUnifiedTopology: true
})
.then(()=> logger.info('Connected to MongoDB!'))
.then(()=> seed().catch(error => logger.error('Error seeding: ', error.message)))
.catch((error: any) => logger.info('Error connecting to MongoDB: ', error.message));