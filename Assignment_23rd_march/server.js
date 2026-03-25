const http = require('http')

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')

  if (req.url === '/') {
    res.writeHead(200)
    res.end(JSON.stringify({ message: 'Welcome to Home Page' }))
  } else if (req.url === '/about') {
    res.writeHead(200)
    res.end(JSON.stringify({ message: 'About Page' }))
  } else if (req.url === '/contact') {
    res.writeHead(200)
    res.end(JSON.stringify({ message: 'Contact Page' }))
  } else {
    res.writeHead(404)
    res.end(JSON.stringify({ error: 'Page Not Found' }))
  }
})

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000')
})