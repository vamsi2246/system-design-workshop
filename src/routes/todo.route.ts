import express,{Router} from 'express';

class TodoRoutes{
    path:string='/todos';
    router:Router=express.Router();

    initializeRoutes(){
        this.router.get(this.path,(req,res)=>{
            res.send('Hello World from Todo Routes');
        });

        this.router.post(this.path,(req,res)=>{
            res.send('Create a new todo');
        });

        this.router.put(`${this.path}/:id`,(req,res)=>{
            res.send(`Update todo with id ${req.params.id}`);
        });

        this.router.delete(`${this.path}/:id`,(req,res)=>{
            res.send(`Delete todo with id ${req.params.id}`);
        });
    }
}

export default TodoRoutes;
