const mysql = require('mysql2')

const conexao = mysql.createConnection({
    host: 'localhost',
    password: '',
    user: 'root',
    database: 'testeLogin'
})

conexao.connect((err)=>{
    if(err){
        console.log('erro ao conecatr banco')
    }
    else{
        console.log('Conectado com succeso')
    }
})

module.exports = conexao