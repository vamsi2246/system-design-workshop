import { Request, Response } from 'express';
import { BookService } from '../services/book.service';

export class BookController {
    private bookService: BookService;

    constructor() {
        this.bookService = new BookService();
    }


    create = (req: Request, res: Response): void => {
        try {
            const { title, author, isbn, publishedYear } = req.body;
            if (!title || !author || !isbn || !publishedYear) {
                res.status(400).json({ error: 'Missing fields' });
                return;
            }
            const book = this.bookService.createBook(title, author, isbn, publishedYear);
            res.status(201).json(book);
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }

    getAll = (req: Request, res: Response): void => {
        try {
            const books = this.bookService.getAllBooks();
            res.status(200).json(books);
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }

    getOne = (req: Request, res: Response): void => {
        try {
            const book = this.bookService.getBookById(req.params.id as string);
            if (!book) {
                res.status(404).json({ error: 'Not found' });
                return;
            }
            res.status(200).json(book);
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }

    update = (req: Request, res: Response): void => {
        try {
            const updatedBook = this.bookService.updateBook(req.params.id as string, req.body);
            if (!updatedBook) {
                res.status(404).json({ error: 'Not found' });
                return;
            }
            res.status(200).json(updatedBook);
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }

    delete = (req: Request, res: Response): void => {
        try {
            const success = this.bookService.deleteBook(req.params.id as string);
            if (!success) {
                res.status(404).json({ error: 'Not found' });
                return;
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }
}
