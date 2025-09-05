import axios from 'axios'
import { BookResponse, BooksProvider } from './types.ts'
import { bookResponseParser } from './parser.ts'

const BooksProviderURL = 'https://api.example.com'

export const booksProvider: BooksProvider = {
  getBooks: async () => {
    try {
      const response = await axios.get<BookResponse[]>(`${BooksProviderURL}/books`)
      return bookResponseParser(response.data)
    } catch (error) {
      throw new Error('Failed to fetch books')
    }
  }
}