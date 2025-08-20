const express = require('express')
const app = express()
const cors = require('cors')

const conexao = require('')


app.use(cors())
app.use(express.json())

const rotaLogin = require('./routes/rotaLogin')
app.use(rotaLogin)



app.listen(3000, ()=>{
    console.log('Conectado ao usuario')
})