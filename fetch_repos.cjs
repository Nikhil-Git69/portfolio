const https = require('https');

const options = {
  hostname: 'api.github.com',
  path: '/users/Nikhil-Git69/repos?per_page=100',
  method: 'GET',
  headers: {
    'User-Agent': 'Node.js'
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const repos = JSON.parse(data);
    if(Array.isArray(repos)) {
      repos.forEach(r => {
        console.log(`${r.name} | ${r.language} | Stars: ${r.stargazers_count} | Desc: ${r.description || 'None'}`);
      });
    } else {
      console.log(data);
    }
  });
});

req.on('error', (e) => console.error(e));
req.end();
