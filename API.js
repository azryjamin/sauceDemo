const axios = require('axios');
const assert = require('assert');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

describe('API Tests - JSONPlaceholder', function() {
  this.timeout(10000);

  describe('GET Requests', function() {
    
    it('should get all posts', async function() {
      const response = await axios.get(`${BASE_URL}/posts`);
      
      assert.strictEqual(response.status, 200);
      assert(Array.isArray(response.data));
      assert(response.data.length > 0);
      console.log(`✓ Retrieved ${response.data.length} posts`);
    });

    it('should get a single post by ID', async function() {
      const postId = 1;
      const response = await axios.get(`${BASE_URL}/posts/${postId}`);
      
      assert.strictEqual(response.status, 200);
      assert.strictEqual(response.data.id, postId);
      assert(response.data.title);
      assert(response.data.body);
      console.log(`✓ Retrieved post: "${response.data.title}"`);
    });

    it('should get all users', async function() {
      const response = await axios.get(`${BASE_URL}/users`);
      
      assert.strictEqual(response.status, 200);
      assert(Array.isArray(response.data));
      assert.strictEqual(response.data.length, 10);
      console.log(`✓ Retrieved ${response.data.length} users`);
    });

    it('should get comments for a post', async function() {
      const postId = 1;
      const response = await axios.get(`${BASE_URL}/posts/${postId}/comments`);
      
      assert.strictEqual(response.status, 200);
      assert(Array.isArray(response.data));
      assert(response.data.length > 0);
      console.log(`✓ Retrieved ${response.data.length} comments for post ${postId}`);
    });
  });

  describe('POST Requests', function() {
    
    it('should create a new post', async function() {
      const newPost = {
        title: 'Test Post',
        body: 'This is a test post created by API testing',
        userId: 1
      };

      const response = await axios.post(`${BASE_URL}/posts`, newPost);
      
      assert.strictEqual(response.status, 201);
      assert.strictEqual(response.data.title, newPost.title);
      assert.strictEqual(response.data.body, newPost.body);
      assert.strictEqual(response.data.userId, newPost.userId);
      assert(response.data.id);
      console.log(`✓ Created post with ID: ${response.data.id}`);
    });

    it('should create a new user', async function() {
      const newUser = {
        name: 'Azri Jamin',
        username: 'azrijamin',
        email: 'azri@test.com'
      };

      const response = await axios.post(`${BASE_URL}/users`, newUser);
      
      assert.strictEqual(response.status, 201);
      assert.strictEqual(response.data.name, newUser.name);
      assert(response.data.id);
      console.log(`✓ Created user: ${response.data.name}`);
    });
  });

  describe('PUT Requests', function() {
    
    it('should update a post', async function() {
      const postId = 1;
      const updatedPost = {
        id: postId,
        title: 'Updated Title',
        body: 'Updated body content',
        userId: 1
      };

      const response = await axios.put(`${BASE_URL}/posts/${postId}`, updatedPost);
      
      assert.strictEqual(response.status, 200);
      assert.strictEqual(response.data.title, updatedPost.title);
      assert.strictEqual(response.data.body, updatedPost.body);
      console.log(`✓ Updated post ${postId}`);
    });
  });

  describe('PATCH Requests', function() {
    
    it('should partially update a post', async function() {
      const postId = 1;
      const partialUpdate = {
        title: 'Partially Updated Title'
      };

      const response = await axios.patch(`${BASE_URL}/posts/${postId}`, partialUpdate);
      
      assert.strictEqual(response.status, 200);
      assert.strictEqual(response.data.title, partialUpdate.title);
      console.log(`✓ Patched post ${postId}`);
    });
  });

  describe('DELETE Requests', function() {
    
    it('should delete a post', async function() {
      const postId = 1;
      const response = await axios.delete(`${BASE_URL}/posts/${postId}`);
      
      assert.strictEqual(response.status, 200);
      console.log(`✓ Deleted post ${postId}`);
    });
  });

  describe('Error Handling', function() {
    
    it('should return 404 for non-existent post', async function() {
      try {
        await axios.get(`${BASE_URL}/posts/99999`);
        assert.fail('Should have thrown an error');
      } catch (error) {
        assert.strictEqual(error.response.status, 404);
        console.log('✓ Correctly returned 404 for non-existent resource');
      }
    });
  });

  describe('Response Validation', function() {
    
    it('should validate post structure', async function() {
      const response = await axios.get(`${BASE_URL}/posts/1`);
      const post = response.data;
      
      assert(post.hasOwnProperty('id'));
      assert(post.hasOwnProperty('title'));
      assert(post.hasOwnProperty('body'));
      assert(post.hasOwnProperty('userId'));
      assert.strictEqual(typeof post.id, 'number');
      assert.strictEqual(typeof post.title, 'string');
      assert.strictEqual(typeof post.body, 'string');
      assert.strictEqual(typeof post.userId, 'number');
      console.log('✓ Post structure validated');
    });

    it('should validate response headers', async function() {
      const response = await axios.get(`${BASE_URL}/posts`);
      
      assert(response.headers['content-type'].includes('application/json'));
      console.log('✓ Response headers validated');
    });
  });
});