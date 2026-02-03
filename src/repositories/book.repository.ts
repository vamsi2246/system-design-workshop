import { Book } from '../models/book.model';

export class BookRepository {
    private books: Map<string, Book>;

    constructor() {
        this.books = new Map<string, Book>();
    }

    create(book: Book): Book {
        this.books.set(book.id, book);
        return book;
    }

    findAll(): Book[] {
        return Array.from(this.books.values());
    }

    findById(id: string): Book | undefined {
        return this.books.get(id);
    }

    update(id: string, data: Partial<Book>): Book | undefined {
        const book = this.books.get(id);
        if (!book) return undefined;

        const updated = { ...book, ...data, id };
        this.books.set(id, updated);
        return updated;
    }

    delete(id: string): boolean {
        return this.books.delete(id);
    }
}
