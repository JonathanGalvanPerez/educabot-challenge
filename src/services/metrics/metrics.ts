import { BooksProvider } from "../../providers/books/types";
import { getBooksWrittenByAuthor, getCheapestBook, getMeanUnitsSold } from "./helpers";
import { MetricService } from "./types";

export const metricServiceFactory = (booksProvider: BooksProvider): MetricService => ({
    getBooksMetricsByAuthor: async (author: string) => {
        const books = await booksProvider.getBooks()
        const meanUnitsSold = getMeanUnitsSold(books)
        const cheapestBook = getCheapestBook(books)
        const booksWrittenByAuthor = author ? getBooksWrittenByAuthor(books, author) : []
        return {
            meanUnitsSold,
            cheapestBook,
            booksWrittenByAuthor,
        }
    }
})