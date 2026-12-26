/* eslint-disable no-undef */
import express from "express";
import {createServer} from 'http'
import {Server as SocketIOServer} from 'socket.io'
import Redis from "ioredis"
import cors from "cors";
import dotenv from "dotenv";
import loginRouter from './Routes/login.js'
import { authenticateToken } from "./middlewares/authenticateToken.js";
import productRouter from './Routes/product.js'
import customerRouter from './Routes/customer.js'
import invoiceRouter from './Routes/invoices.js'
import attributeTableRouter from './Routes/attribute_tables.js'
import stockItemsRouter from './Routes/stock_item.js'
import inventoryRouter from './Routes/inventory.js'
import gstPercentRouter from './Routes/gst_percent.js'
import staffRouter from './Routes/staff.js'


dotenv.config();

const app = express();
const port = process.env.PORT || 5000;



app.use(cors());
app.use(express.json());

const httpServer=createServer(app)

const io=new SocketIOServer(httpServer,{
    cors:{
        origin:'http://localhost:3000',
        methods:['GET','POST'],
        credentials:true
    }
});


io.on('connection',(socket)=>{
    console.log(`client connected: ${socket.id}`)
    //authentication for websocket connection
    
    socket.on('joinRoom',({roomName,userRole,userId})=>{
        //check if user is authorized to join this room
        socket.join(roomName)
        console.log(`client ${socket.id} joined room: ${roomName}`)
    });
    
    socket.on('disconnect',()=>{
        console.log(`client disconnected: ${socket.id}`)
    })
})

const redisPublisher=new Redis()
const redisSubscriber=new Redis()

redisSubscriber.on('message',(channel,message)=>{
    console.log(`received message from redis channel ${channel}: ${message}`)
    try{
        const data=JSON.parse(message)
        if(channel==='sale_updates'){
            io.to([`store_${data.storeId}_sale`,'global_sale_update']).emit('saleUpdate',data)
        }
        else if(channel==='customer_updates'){
            io.to('global_customer_update').emit('customerUpdate',data)
        }
        else if(channel==='inventory_updates'){
            io.to([`store_${data.storeId}_inventory`,'global_inventory_update']).emit('inventoryUpdate',data)
        }
    }
    catch(e){
        console.log('Error parsing Redis message: ',e)
    }
})



redisSubscriber.subscribe(
    'sales_updates',
    'customer_updates',
    'inventory_updates'
)






app.use('/login',loginRouter)

// app.use(authenticateToken)

app.use('/products',productRouter)
app.use('/customers',customerRouter)

app.use('/stock_items',stockItemsRouter)
app.use('/invoices',invoiceRouter)
app.use('/attribute_tables',attributeTableRouter)
app.use('/inventory',inventoryRouter)
app.use('/gst_percent',gstPercentRouter)
app.use('/staff',staffRouter)
  
httpServer.listen(port);
console.log("server listening at port, ", port);

export {io,redisPublisher}
