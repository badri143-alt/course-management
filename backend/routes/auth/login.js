const express = require('express');
const bcrypt =  require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../../db/database');

const router = express.Router();

router.post('/login',(req,res)=>{
    const {email, password} = req.body;

    db.get('SELECT * FROM users WHERE email = ?',[email],(err,user)=>{
        if(!user)
            return res.status(400).json({message:"Invalid credentials"});
        const isMatch = bcrypt.compareSync(password,user.password);

        if(!isMatch)
            return res.status(401).json({message:"Invalid credentials"});
        const token = jwt.sign({id:user.id},process.env.JWT_SECRET,
            {expiresIn : "1h",}
        );
        res.json({token});

    });

});

module.exports = router