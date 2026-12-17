import test from 'node:test';
import assert from 'node:assert/strict';
import { initDatabase, getSiteContent, createRegistration } from '../server/db.js';
import {
  createProject,
  createSummitRegistration,
  listProjects,
  listSummitRegistrations,
  removeProject,
  removeSummitRegistration,
  signupUser,
  joinProject,
} from '../server/cms.js';

test('database initializes and loads seeded content', () => {
  const db = initDatabase();
  const services = getSiteContent('services');
  const plans = getSiteContent('membership');

  assert.ok(db);
  assert.ok(Array.isArray(services) && services.length > 0);
  assert.ok(Array.isArray(plans) && plans.length > 0);
});

test('registration can be saved to the database', () => {
  const result = createRegistration({
    name: 'Test User',
    email: 'test@example.com',
    whatsapp: '+123456789',
    service: 'Summit Waitlist',
    price: '₦10,000',
    receiptName: 'receipt.png'
  });

  assert.ok(result && result.id);
  assert.equal(result.name, 'Test User');
});

test('summit registrations and projects can be listed and removed', () => {
  const project = createProject({
    name: 'AI Community Portal',
    description: 'Build a portal for members to discover events and projects.',
    category: 'web',
    requiresSignup: true
  });

  const summit = createSummitRegistration({
    name: 'Alice Builder',
    email: 'alice@example.com'
  });

  assert.ok(project && project.id);
  assert.ok(summit && summit.id);
  assert.equal(listProjects().length > 0, true);
  assert.equal(listSummitRegistrations().length > 0, true);
  assert.ok(removeProject(project.id));
  assert.ok(removeSummitRegistration(summit.id));
});

test('user signup and project join are gated by account signup', () => {
  const user = signupUser({ name: 'New Builder', email: 'builder@example.com', password: 'secure123' });
  const joined = joinProject({ userId: user.id, projectId: 'alpha-project' });

  assert.ok(user && user.id);
  assert.equal(joined.success, true);
  assert.equal(joinProject({ userId: 'missing-user', projectId: 'alpha-project' }).success, false);
});
