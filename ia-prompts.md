# Consultas

## Prompt
    Crea un tipo BookDto basado en este json:
```json
{
    "id":1,
    "name":"The Fellowship of the Ring",
    "author":"J.R.R. Tolkien",
    "units_sold":50000000,
    "price":20
}
```
## Respuesta
```typescript
export type BookDto = {
  id: number;
  name: string;
  author: string;
  units_sold: number;
  price: number;
};
```

---

## Prompt
    Infiere los tipos de las respuestas de estas funciones:
   
```typescript
export const getMeanUnitsSold: any = (books: Book[]) => {
  if (books.length === 0) return 0
  const totalUnitsSold = books.reduce((sum, book) => sum + book.unitsSold, 0)
  return totalUnitsSold / books.length
}

export const getCheapestBook: any = (books: Book[]) => {
  if (books.length === 0) return null
  return books.reduce((cheapest, book) => {
    return book.price < cheapest.price ? book : cheapest
  }, books[0])
}

export const getBooksWrittenByAuthor: any = (books: Book[], author: string) => {
  return books.filter(book => book.author.toLowerCase() === author.toLowerCase())
}
```

---

## Respuesta
    Las funciones devuelven los siguientes tipos:
- **getMeanUnitsSold:** retorna un `number`.
- **getCheapestBook:** retorna un `Book | null`.
- **getBooksWrittenByAuthor:** retorna un `Book[]`.

---

Puedes actualizar las firmas así:

```typescript
export const getMeanUnitsSold = (books: Book[]): number => {
  if (books.length === 0) return 0
  const totalUnitsSold = books.reduce((sum, book) => sum + book.unitsSold, 0)
  return totalUnitsSold / books.length
}

export const getCheapestBook = (books: Book[]): Book | null => {
  if (books.length === 0) return null
  return books.reduce((cheapest, book) => {
    return book.price < cheapest.price ? book : cheapest
  }, books[0])
}

export const getBooksWrittenByAuthor = (books: Book[], author: string): Book[] => {
  return books.filter(book => book.author.toLowerCase() === author.toLowerCase())
}
```