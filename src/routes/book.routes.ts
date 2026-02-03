import { Router } from 'express';
import { BookController } from '../controllers/book.controller';

export class BookRoutes {
    router: Router;
    private controller: BookController;

    constructor() {
        this.router = Router();
        this.controller = new BookController();
        this.init();
    }

    private init() {
        this.router.post('/', this.controller.create);
        this.router.get('/', this.controller.getAll);
        this.router.get('/:id', this.controller.getOne);
        this.router.put('/:id', this.controller.update);
        this.router.delete('/:id', this.controller.delete);
    }
}
