# Video 15 – Unit Tests

The Nest 12 project template uses **Vitest** instead of Jest. The API is the same
(`describe`, `it`, `expect`, `beforeEach`); `jest.fn()` becomes `vi.fn()`.
`describe`/`it`/`expect`/`vi` are globals, so no import is needed.

```bash
npm run test                          # vitest run
npm run test -- --reporter=verbose    # one line per test
```

## Structure of a spec file
- `describe()` groups the tests of one class
- `beforeEach()` builds a fresh testing module before every test
- `it()` is one test case, checked with `expect(...).toBe()` / `.toEqual()`

## Testing a Service (`src/app.service.spec.ts`)
```ts
describe('AppService', () => {
  it('getHello() should return "Hello World!"', () => {
    const service = new AppService();
    expect(service.getHello()).toBe('Hello World!');
  });
});
```

## Mocking a dependency (`src/example/example.service.spec.ts`)
`ExampleService` needs the Mongoose model. The test gives it a fake model instead,
so no database is needed:
```ts
const mockExampleModel = {
  find: vi.fn().mockReturnValue({ exec: vi.fn().mockResolvedValue([{ name: 'Nest' }]) }),
};

await Test.createTestingModule({
  providers: [ExampleService, { provide: getModelToken(Example.name), useValue: mockExampleModel }],
}).compile();

it('findAll() should return the documents from the mocked model', async () => {
  expect(await service.findAll()).toEqual([{ name: 'Nest' }]);
  expect(mockExampleModel.find).toHaveBeenCalled();
});
```

Result: 11 test files, 13 tests, all passing.

## Course recap
Modules, controllers, services → routing → DTOs and validation → exception filters →
middleware, pipes, guards, interceptors → MongoDB with Mongoose → CRUD → JWT, guards and roles →
refresh tokens → unit tests. Next: the complete Todo List API.
