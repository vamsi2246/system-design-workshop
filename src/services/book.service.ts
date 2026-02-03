import { Book } from '../models/book.model';
import { BookRepository } from '../repositories/book.repository';

export class BookService {
    private bookRepository: BookRepository;

    constructor() {
        this.bookRepository = new BookRepository();
    }

    createBook(title: string, author: string, isbn: string, publishedYear: number): Book {
        const book: Book = {
            id: Date.now().toString(36) + Math.random().toString(36).substr(2),
            title,
            author,
            isbn,
            publishedYear
        };
        return this.bookRepository.create(book);
    }
    getAllBooks(): Book[] {
        return this.bookRepository.findAll();
    }

    getBookById(id: string): Book | undefined {
        return this.bookRepository.findById(id);
    }

    updateBook(id: string, data: Partial<Book>): Book | undefined {
        return this.bookRepository.update(id, data);
    }

    deleteBook(id: string): boolean {
        return this.bookRepository.delete(id);
    }
}
