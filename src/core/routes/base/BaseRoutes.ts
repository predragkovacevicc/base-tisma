import express from 'express';
import { ItemRoutes, LeagueRoutes, SpinWheelRoutes, PlayerRoutes,
        AuthRoutes, AdministratorRoutes } from '@af/routes';
import LeaderboardRoutes from '../LeaderboardRoutes';

const app = express();

export class BaseRoutes {

    get routes() {
        app.use('/auth', new AuthRoutes().routes);
        app.use('/administrators', new AdministratorRoutes().routes)
        app.use('/players', new PlayerRoutes().routes);
        app.use('/items', new ItemRoutes().routes);
        app.use('/leagues', new LeagueRoutes().routes);
        app.use('/spinWheels', new SpinWheelRoutes().routes);
        app.use('/leaderboards', new LeaderboardRoutes().routes);

        return app;
    }
}