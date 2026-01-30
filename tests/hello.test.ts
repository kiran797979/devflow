import request from 'supertest';
import app from '../src/index';

describe('GET /hello', () => {
  it('should return hello world message', async () => {
    const response = await request(app)
      .get('/hello')
      .expect(200);

    expect(response.body).toEqual({
      message: 'hello world'
    });
  });
});

// This test PASSES - used to verify baseline functionality
