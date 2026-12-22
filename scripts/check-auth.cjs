const assert = require('node:assert/strict');
const {randomBytes} = require('node:crypto');
const origin = 'http://127.0.0.1:5000';

async function check() {
  const email = randomBytes(10).toString('hex') + '@example.invalid';
  const password = randomBytes(20).toString('hex');
  const post = (path, body) => fetch(origin + path, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body)
  });
  const registration = await post('/api/auth/register', {name:'Demo Patient', email, password});
  assert.equal(registration.status, 201);
  const login = await post('/api/auth/login', {email, password});
  assert.equal(login.status, 200);
  const token = (await login.json()).data.token;
  assert.ok(token);
  const me = await fetch(origin+'/api/auth/me', {headers:{Authorization:'Bearer '+token}});
  assert.equal(me.status, 200);
  assert.equal((await fetch(origin+'/api/auth/me')).status, 401);
  for (const path of ['/api/consultation/map-diagnosis','/api/insurance/analyze']) {
    const res = await fetch(origin+path, {method:'POST', headers:{Authorization:'Bearer '+token}});
    assert.equal(res.status, 503);
  }
}
check().catch(error => {console.error(error); process.exitCode=1;});
