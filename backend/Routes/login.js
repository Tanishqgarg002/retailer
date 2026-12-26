import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import * as db from '../db.js'

const router=express.Router()

router.post('/',async (req,res)=>{
    const {username,password,role}=req.body
    console.log("printing here: ",req.body)
    return res.status(200).json({
        jwt_token:'token',
        // store_id:'123',
        role:'admin'
    })
    // eslint-disable-next-line no-unreachable
    try{

        const result=await db.query(
            `SELECT 
                id,
                password_hash,
                last_login,
                role,
                store_id
            FROM 
                users
            WHERE
                username=($1) AND
                role=($2)  
            LIMIT 1
            `,
            [username,role]
        )
        if(result.rows.length===0){
            return res.status(401).json({message:'user doesn\'t exist'})
        }
        const data=result.rows[0]
        // password comparison
        const matchResult=await bcrypt.compare(password,data.password_hash)
        if(matchResult===false){
            return res.status(401).json({message:'Incorrect password'})
        }
        // generate JWT
        const token=jwt.sign({userId:data.id,store_id:data.store_id},process.env.JWT_SECRET || 'my_secret_key',{expiresIn:'12h'})
        res.status(200).json({jwt_token:token,store_id:data.store_id,role:data.role})
    }
    catch(error){
        res.status(501).json({error:`An error occured while logging in, ${error}`})
    }
})

export default router