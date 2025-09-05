import { Book } from "../../models/book"

export type MetricService = {
    getBooksMetricsByAuthor(author: string): Promise<BookMetricsByAuthor>
}

export type BookMetricsByAuthor = {
    meanUnitsSold: number,
    cheapestBook: Book | null,
    booksWrittenByAuthor: Book[]
}