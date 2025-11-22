require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
 app.get('/backend' , (req , res) => {
    res.send('yoo i am learning backend now')
 } )

 app.get('/login' , (req , res) => {
    res.send('please provide your login details')
 } )

 app.get('/pulkit' , (req , res) => {
    res.send('<h1>i will be a great developer one day</h1>')
 } )

app.listen(process.env.PORT, () => {
  console.log(`Example app listeninggg on port ${port}`)
})
 