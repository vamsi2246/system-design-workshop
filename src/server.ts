// const express=require('express');
// const app=express();
// const port=3000;


// app.listen(port,()=>{
//     console.log(`Server is running at http://localhost:${port}`);
// }); 
// npm i -D typescript ts-node-dev @types/node @types/express

import App from './app';

const app=new App()
app.startServer();