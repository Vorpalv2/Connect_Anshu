import { type SchemaTypeDefinition } from 'sanity'
import {
  blogPostSchema,
  authorObject,
  tocEntry,
  paragraphBlock,
  headingBlock,
  quoteBlock,
  imageBlock,
  videoBlock,
  listBlock,
  tableBlock,
  tableCell,
  tableRow
} from "@/sanity/schemaTypes/blogPost" // adjust path if needed

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blogPostSchema,
    authorObject,
    tocEntry,
    paragraphBlock,
    headingBlock,
    quoteBlock,
    imageBlock,
    videoBlock,
    listBlock,
    tableBlock,
    tableCell,
    tableRow
  ],
}
