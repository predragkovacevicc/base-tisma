import express from 'express';
import bodyParser from 'body-parser';
import logger from 'morgan';
import cookieParser from 'cookie-parser';
import path from 'path';

import { BaseRoutes } from '../../routes/base/BaseRoutes'

class MiddlewareBase {
    static get configuration(){
        var app = express();
        app.use(bodyParser.json());
        app.use(express.json());
        app.use(express.urlencoded({extended: true}));
        app.use(cookieParser());
        app.use(express.static(path.join(__dirname, 'public')));
        app.use(logger('dev'));
        app.use('/api', new BaseRoutes().routes);

        return app;
    }
}

Object.seal(MiddlewareBase);
export = MiddlewareBase;