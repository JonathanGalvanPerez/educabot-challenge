import { BookResponse } from './types';
import { Book } from "../../models/book"

export const bookResponseParser = (bookResponse: BookResponse[]): Book[] => {
  return bookResponse.map(e => ({
    id: e.id.toString(),
    name: e.name,
    author: e.author,
    unitsSold: e.units_sold,
    price: e.price,
  }))
}