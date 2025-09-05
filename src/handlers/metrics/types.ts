import { Book } from "../../models/book";

export interface GetMetricsQuery {
  author?: string
}

export interface GetBooksMetricsByAuthorToOutput {
  mean_units_sold: number,
  cheapest_book:  Book | null,
  books_written_by_author: Book[]
}