const express = require('express')
const router = express.Router()


router.post('/logar',(req, res)=>{
    const {token} = req.body

    console.log(token)
})


module.exports = router