import express from 'express';
import TodoRoutes from './routes/todo.route';
import { BookRoutes } from './routes/book.routes';

const todoRoutes = new TodoRoutes();

class App {
    app: express.Application;
    port: number | string = 8080;

    constructor() {
        this.app = express();
        this.initializeMiddlewares();
        this.initializeRoutes();
    }

    private initializeMiddlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    private initializeRoutes() {

        const bookRoutes = new BookRoutes();
        this.app.use('/api/books', bookRoutes.router);
    }

    startServer() {
        this.app.listen(this.port, () => {
            console.log(`Server is running at http://localhost:${this.port}`);
        });
    }
}

export default App;

