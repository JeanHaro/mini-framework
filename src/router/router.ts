import { Application, Request, Response } from 'express';
import 'reflect-metadata';

// Decoradores
import { CONTROLLER_KEY } from '../decorators/controller.decorator';
import { ROUTES_KEY } from '../decorators/http.decorators';
import { PARAMS_KEY } from '../decorators/params.decorators';

export function registerControllers(
    app: Application,
    controllers: any[]
): void {
    for ( const Controller of controllers ) {
        const instance = new Controller();
        const prefix = Reflect.getMetadata(CONTROLLER_KEY, Controller);
        const routes = Reflect.getMetadata(ROUTES_KEY, Controller) ?? [];

        for ( const route of routes ) {
            const fullPath = `${prefix}${route.path}`;
            const method = route.method.toLowerCase();

            (app as any)[method]( fullPath, (req: Request, res: Response) => {
                // Leemos los params del método
                const paramMetadata = Reflect.getMetadata(
                    PARAMS_KEY,
                    instance,
                    route.handlerName
                ) ?? [];

                // Resuelve cada param según su tipo
                const args: any[] = [];

                for ( const param of paramMetadata ) { 
                    switch ( param.type ) {
                        case 'param':
                            args[param.index] = req.params[param.key!];
                            break;
                        case 'body':
                            args[param.index] = req.body;
                            break;
                        case 'query':
                            args[param.index] = req.query;
                            break;
                    }
                }

                // Llamamos al handler con los params resueltos
                const result = instance[route.handlerName](...args);

                // Retornamos el resultado como JSON
                res.json(result);
            });
        }
    }
}