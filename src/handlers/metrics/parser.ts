import { BookMetricsByAuthor } from "../../services/metrics/types"
import { GetBooksMetricsByAuthorToOutput } from "./types"

export const parseGetBooksMetricsByAuthorToOutput = (data: BookMetricsByAuthor): GetBooksMetricsByAuthorToOutput => {
  return {
    mean_units_sold: data.meanUnitsSold,
    cheapest_book: data.cheapestBook,
    books_written_by_author: data.booksWrittenByAuthor
  }
}