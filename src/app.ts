import express, { Application } from 'express';

// Rutas
import { registerControllers } from './router/router';

export class App {
    private app: Application = express();
    private port: number;

    constructor ( port: number ) {
        this.port = port;
        this.app.use(express.json()); // parsea el body como JSON
    }

    registerControllers ( controllers: any[] ): this {
        registerControllers(this.app, controllers);

        return this; // permite encadenamiento
    }

    listen(): void {
        this.app.listen( this.port, () => {
            console.log(`Servir running on http://localhost:${this.port}`);
        })
    }
}