/* eslint-disable no-undef */
import dotenv from 'dotenv'
import pg from 'pg'

dotenv.config()

const {Pool}=pg

const pool=new Pool({
    user:process.env.PGUSER,
    host:process.env.PGHOST,
    database:process.env.PGDB,
    password:process.env.PGPASSWORD,
    port: parseInt(process.env.PGPORT || 5432,10)
})

export const getpool=()=>pool;

export const query=async(text,params)=>{
    const start=Date.now()
    const res=await pool.query(text,params)
    const duration=Date.now()-start
    console.log(`Query executed`,{text,duration,row:res.rowCount})
    return res
}

export const getClient=async()=>{
    const client=await pool.connect().then(() => {
        console.log("connected to postgres");
      })
      .catch((err) => {
        console.error("error connecting to postgres", err);
      });
    // const query=client.query
    // const release=client.release
    // const to=setTimeout(() => {
    //     console.log('this client has been checked out for 5 seconds now')
    //     console.log(`printing last query executed`,client.lastArg)
    // }, 5000);
    // // monkey patching
    // client.query=(...arg)=>{
    //     client.lastArg=arg
    //     return query.apply(client,arg)
    // }
    // client.release=()=>{
    //     clearTimeout(to)
    //     client.query=query
    //     client.release=release
    //     return release.apply(client)
    // }
    return client
}
//remove this monkey patching/diagnostic code during production; 





