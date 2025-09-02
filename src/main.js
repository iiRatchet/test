const express = require("express")
const app = express()
const port = 3000
app.get('/', (req, res) => {res.send('I dont like minors')})
app.get('/yousef/test', (req, res) => {res.send('i like milfs')})
app.listen(port,()=>{console.log("server running")})    
   

