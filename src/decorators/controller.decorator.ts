import 'reflect-metadata';

export const CONTROLLER_KEY = 'controller:prefix';

export function Controller ( prefix: string ) {
    return function ( constructor: Function ) {
        // guarda prefix en la metadata de constructor
        Reflect.defineMetadata(
            CONTROLLER_KEY,
            prefix,
            constructor
        );
    }
}