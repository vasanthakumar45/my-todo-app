const request  = require('supertest');
const mongoose = require('mongoose');
const app      = require('../src/app');

// ─── Test Database Setup ───────────────────────────
const TEST_DB = 'mongodb://localhost:27017/tododb_test';

// Run once before ALL tests
beforeAll(async () => {
  await mongoose.connect(TEST_DB);
});

// Run once after ALL tests
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

// Run after EACH test — clean slate!
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

// ─── Test Suite 1: Health Check ───────────────────
describe('Health Check', () => {

  test('GET /health returns 200 and healthy status', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
    expect(res.body.message).toBe('Todo API is running!');
    expect(res.body.timestamp).toBeDefined();
  });

});

// ─── Test Suite 2: GET /todos ──────────────────────
describe('GET /todos', () => {

  test('returns empty array when no todos exist', async () => {
    const res = await request(app).get('/todos');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('returns all todos after creating some', async () => {
    // Create 2 todos first
    await request(app).post('/todos')
      .send({ title: 'Todo One' });
    await request(app).post('/todos')
      .send({ title: 'Todo Two' });

    const res = await request(app).get('/todos');

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
  });

});

// ─── Test Suite 3: POST /todos ─────────────────────
describe('POST /todos', () => {

  test('creates a todo with title and description', async () => {
    const res = await request(app)
      .post('/todos')
      .send({
        title: 'Learn Jest',
        description: 'Write amazing tests'
      });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Learn Jest');
    expect(res.body.description).toBe('Write amazing tests');
    expect(res.body.completed).toBe(false);
    expect(res.body._id).toBeDefined();
    expect(res.body.createdAt).toBeDefined();
  });

  test('creates todo with only title (description optional)', async () => {
    const res = await request(app)
      .post('/todos')
      .send({ title: 'Simple Todo' });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Simple Todo');
    expect(res.body.description).toBe('');
  });

  test('fails when title is missing', async () => {
    const res = await request(app)
      .post('/todos')
      .send({ description: 'No title here' });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

});

// ─── Test Suite 4: PUT /todos/:id ──────────────────
describe('PUT /todos/:id', () => {

  test('marks a todo as completed', async () => {
    // Create first
    const created = await request(app)
      .post('/todos')
      .send({ title: 'Mark Me Complete' });

    const id = created.body._id;

    // Update
    const res = await request(app)
      .put(`/todos/${id}`)
      .send({ completed: true });

    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
    expect(res.body._id).toBe(id);
  });

  test('updates todo title', async () => {
    const created = await request(app)
      .post('/todos')
      .send({ title: 'Old Title' });

    const res = await request(app)
      .put(`/todos/${created.body._id}`)
      .send({ title: 'New Title' });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe('New Title');
  });

  test('returns 404 for non-existent todo', async () => {
    const fakeId = '507f1f77bcf86cd799439011';

    const res = await request(app)
      .put(`/todos/${fakeId}`)
      .send({ completed: true });

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Todo not found');
  });

});

// ─── Test Suite 5: DELETE /todos/:id ──────────────
describe('DELETE /todos/:id', () => {

  test('deletes a todo successfully', async () => {
    // Create first
    const created = await request(app)
      .post('/todos')
      .send({ title: 'Delete Me' });

    const id = created.body._id;

    // Delete
    const res = await request(app).delete(`/todos/${id}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe('Todo deleted successfully');

    // Verify it's gone
    const todos = await request(app).get('/todos');
    expect(todos.body.length).toBe(0);
  });

  test('returns 404 for non-existent todo', async () => {
    const fakeId = '507f1f77bcf86cd799439011';

    const res = await request(app).delete(`/todos/${fakeId}`);

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Todo not found');
  });

});
