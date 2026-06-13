# mini-framework

A minimal HTTP framework built from scratch with TypeScript decorators and `reflect-metadata`. Built as a learning project to understand how NestJS works internally.

> ⚠️ This is a learning project — not intended for production use. For production, use [NestJS](https://nestjs.com).

```typescript
@Controller('/heroes')
class HeroController {

    @Get('/')
    getAll() {
        return [{ id: 1, name: 'Flash', power: 'Speed' }];
    }

    @Get('/:id')
    getById(@Param('id') id: string) {
        return { id, name: 'Flash', power: 'Speed' };
    }

    @Post('/')
    create(@Body() body: any) {
        return { ...body, id: 2 };
    }
}

new App(3000)
    .registerControllers([HeroController])
    .listen();
// 🚀 Server running on http://localhost:3000
```

---

## 🎯 Purpose

This project exists to answer the question: **how does NestJS actually work?**

By building it from scratch, you learn:
- How `@Controller` and `@Get/@Post` decorators register routes automatically
- How `@Param`, `@Body`, `@Query` extract values from Express requests
- How `reflect-metadata` enables runtime metadata on classes and methods
- How a framework resolves parameters and calls handlers automatically
- The Fluent Interface pattern for expressive API design

---

## 🏗️ Architecture

```
src/
├── decorators/
│   ├── controller.decorator.ts  ← @Controller('/prefix')
│   ├── http.decorators.ts       ← @Get, @Post, @Put, @Delete
│   └── params.decorators.ts     ← @Param, @Body, @Query
├── router/
│   └── router.ts                ← reads metadata, registers Express routes
├── app.ts                       ← main App class with fluent interface
└── index.ts                     ← controllers and server bootstrap
```

---

## ⚙️ How it works internally

### 1. Decorators store metadata

```typescript
// @Controller stores the route prefix on the class
Reflect.defineMetadata('controller:prefix', '/heroes', HeroController);

// @Get stores route metadata in an array
Reflect.defineMetadata('routes', [
    { method: 'GET', path: '/:id', handlerName: 'getById' }
], HeroController);

// @Param stores parameter metadata per method
Reflect.defineMetadata('params', [
    { index: 0, type: 'param', key: 'id' }
], instance, 'getById');
```

### 2. Router reads metadata and registers Express routes

```typescript
// registerControllers() does this automatically:
const prefix = Reflect.getMetadata('controller:prefix', Controller); // '/heroes'
const routes = Reflect.getMetadata('routes', Controller);            // [{ method, path, handlerName }]

// Registers: app.get('/heroes/:id', handler)
app.get('/heroes/:id', (req, res) => {
    // resolves @Param('id') → req.params.id
    // calls getById(req.params.id)
    // returns res.json(result)
});
```

### 3. Parameters are resolved automatically

```typescript
// @Param('id') → req.params['id']
// @Body()      → req.body
// @Query()     → req.query
```

---

## 🚀 Usage

### 1. Create a controller

```typescript
import { Controller } from './decorators/controller.decorator';
import { Get, Post, Put, Delete } from './decorators/http.decorators';
import { Param, Body, Query } from './decorators/params.decorators';

@Controller('/users')
class UserController {

    @Get('/')
    getAll() {
        return [{ id: 1, name: 'Jean' }];
    }

    @Get('/:id')
    getById(@Param('id') id: string) {
        return { id, name: 'Jean' };
    }

    @Post('/')
    create(@Body() body: any) {
        return { ...body, id: 2 };
    }

    @Put('/:id')
    update(@Param('id') id: string, @Body() body: any) {
        return { id, ...body };
    }

    @Delete('/:id')
    remove(@Param('id') id: string) {
        return { deleted: true, id };
    }
}
```

### 2. Bootstrap the server

```typescript
import 'reflect-metadata';
import { App } from './app';

new App(3000)
    .registerControllers([UserController, HeroController])
    .listen();
```

---

## 📋 API Reference

### Decorators — Class

| Decorator | Description |
|-----------|-------------|
| `@Controller(prefix)` | Marks a class as a route controller with a base path |

### Decorators — Method

| Decorator | HTTP Method | Description |
|-----------|-------------|-------------|
| `@Get(path)` | GET | Registers a GET route |
| `@Post(path)` | POST | Registers a POST route |
| `@Put(path)` | PUT | Registers a PUT route |
| `@Delete(path)` | DELETE | Registers a DELETE route |

### Decorators — Parameter

| Decorator | Source | Description |
|-----------|--------|-------------|
| `@Param(key)` | `req.params[key]` | Extracts a URL parameter |
| `@Body()` | `req.body` | Extracts the request body |
| `@Query()` | `req.query` | Extracts the query string |

### `App`

| Method | Description |
|--------|-------------|
| `new App(port)` | Creates a new Express app on the given port |
| `.registerControllers(controllers[])` | Registers controllers — chainable |
| `.listen()` | Starts the server |

---

## 🔧 Tech Stack

- **TypeScript** with `experimentalDecorators` and `emitDecoratorMetadata`
- **reflect-metadata** for runtime metadata storage
- **Express** as the underlying HTTP server
- **ts-node** for development execution

---

## 🆚 mini-framework vs NestJS

| Feature | mini-framework | NestJS |
|---------|---------------|--------|
| `@Controller`, `@Get`, `@Post` | ✅ | ✅ |
| `@Param`, `@Body`, `@Query` | ✅ | ✅ |
| Dependency Injection | ❌ | ✅ |
| Pipes & Validation | ❌ | ✅ |
| Guards & Interceptors | ❌ | ✅ |
| Modules | ❌ | ✅ |
| WebSockets | ❌ | ✅ |
| Production ready | ❌ | ✅ |

The core concept — decorators that register routes and resolve parameters automatically — is identical. NestJS adds many more layers on top.

---

## 📚 What to learn next

After understanding how this works, explore the real framework:

- **[NestJS](https://nestjs.com)** — production-ready framework with the same decorator pattern
- **[Express](https://expressjs.com)** — the underlying HTTP layer mini-framework uses
- **[Fastify](https://fastify.dev)** — faster alternative to Express, also supported by NestJS

---

## 📄 License

MIT