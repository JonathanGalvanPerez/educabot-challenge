import { Book } from "../../models/book";

export type BooksProvider = {
  getBooks: () => Promise<Book[]>
}

export type BookResponse = {
  id: number;
  name: string;
  author: string;
  units_sold: number;
  price: number;
};