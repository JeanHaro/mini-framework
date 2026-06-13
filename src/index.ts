import 'reflect-metadata';

// App
import { App } from './app';

// Decoradores
import { 
    Controller 
} from './decorators/controller.decorator';

import { 
    Get, 
    Post 
} from './decorators/http.decorators';

import { 
    Param, 
    Body 
} from './decorators/params.decorators';

@Controller('/heroes')
class HeroController {
    @Get('/')
    getAll() {
        return [
            { id: 1, name: 'Flash', power: 'Velocidad' },
            { id: 2, name: 'Superman', power: 'Fuerza' }
        ]
    }

    @Get('/:id')
    getById ( @Param('id') id: string ) {
        return { 
            id, 
            name: 'Flash', 
            power: 'Velocidad' 
        };
    }

    @Post('/')
    create ( @Body() body: any ) {
        return { 
            ...body, 
            id: 3 
        };
    }
}

new App(3000)
    .registerControllers([HeroController])
    .listen();