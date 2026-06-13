import 'reflect-metadata';

type TypeMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RouteMetadata {
    method: TypeMethod;
    path: string;
    handlerName: string; // nombre del método en el controlador
}

export const ROUTES_KEY = 'routes';

function createHttpDecorator ( method: TypeMethod ) {
    return function ( path: string ) {
        return function ( target: any, handlerName: string ) {
            // Lee las metadatas de ruta existentes
            const routes: RouteMetadata[] = Reflect.getMetadata(
                ROUTES_KEY,
                target.constructor
            ) ?? []; // Si n oexiste arranca con array vacio

            // Agregamos la nueva ruta
            routes.push({
                method,         // <- 'GET', 'POST', etc
                path,           // <- /heroes/:id
                handlerName     // <- 'getHero'
            });

            // Guarda el array actualizado
            Reflect.defineMetadata(
                ROUTES_KEY,
                routes,
                target.constructor
            );
        }
    }
}

export const Get = createHttpDecorator('GET');
export const Post = createHttpDecorator('POST');
export const Put = createHttpDecorator('PUT');
export const Delete = createHttpDecorator('DELETE');