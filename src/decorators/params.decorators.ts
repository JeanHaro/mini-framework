import 'reflect-metadata';

type ParamType = 'param' | 'body' | 'query';

interface ParamMetadata {
    index: number;      // posición del parámetro
    type: ParamType;    // 'param', 'body', 'query'
    key?: string;       // nombre del param ej: 'id'
}

export const PARAMS_KEY = 'params';

function createParamDecorator ( type: ParamType, key?: string ) {
    return function( 
        target: any, 
        methodName: string, 
        parameterIndex: number
    ) {
        const params: ParamMetadata[] = Reflect.getMetadata(
            PARAMS_KEY, 
            target, 
            methodName
        ) ?? [];

        params.push({ 
            index: parameterIndex, 
            type, 
            key 
        });

        Reflect.defineMetadata(PARAMS_KEY, params, target, methodName);
    }
}

export const Param = ( key: string ) => createParamDecorator('param', key);
export const Body = () => createParamDecorator('body');
export const Query = () => createParamDecorator('query');