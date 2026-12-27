import { defineField, defineType } from 'sanity'

// ─── Author (embedded object, not a separate document) ───────────────────────

export const authorObject = defineType({
  name: 'author',
  title: 'Author',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'avatar',
      title: 'Avatar Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Upload the author avatar image to Sanity.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'bio', media: 'avatar' },
  },
})

// ─── Content blocks (matches the ContentBlock union type) ─────────────────────
// ─── Cell ─────────────────────────────────────────────────────────────────────
// A single cell — plain text only. Extend `type` to 'block' if you need
// rich text inside cells, but that adds significant complexity.

const tableCell = defineType({
  name: 'tableCell',
  title: 'Cell',
  type: 'object',
  fields: [
    defineField({
      name: 'value',
      title: 'Value',
      type: 'text',
      rows: 1,
    }),
  ],
  preview: {
    select: { title: 'value' },
  },
})

// ─── Row ──────────────────────────────────────────────────────────────────────

const tableRow = defineType({
  name: 'tableRow',
  title: 'Row',
  type: 'object',
  fields: [
    defineField({
      name: 'cells',
      title: 'Cells',
      type: 'array',
      of: [{ type: 'tableCell' }],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: 'cells' },
    prepare({ title }: { title?: { value?: string }[] }) {
      const cells = title ?? []
      return {
        title: cells.map((c) => c?.value ?? '—').join(' | '),
      }
    },
  },
})

// ─── Table block ──────────────────────────────────────────────────────────────

const tableBlock = defineType({
  name: 'tableBlock',
  title: 'Table',
  type: 'object',
  fields: [
    defineField({
      name: 'caption',
      title: 'Caption (optional)',
      type: 'string',
      description: 'Short label shown below the table.',
    }),
    defineField({
      name: 'hasHeaderRow',
      title: 'First row is a header',
      type: 'boolean',
      description: 'Renders the first row in bold with a distinct background.',
      initialValue: true,
    }),
    defineField({
      name: 'rows',
      title: 'Rows',
      type: 'array',
      of: [{ type: 'tableRow' }],
      description: 'Add rows. Each row can have as many cells as you need — just keep column counts consistent.',
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      rows:    'rows',
      caption: 'caption',
    },
    prepare({ rows, caption }: { rows?: unknown[]; caption?: string }) {
      const rowCount = rows?.length ?? 0
      const colCount = (rows?.[0] as { cells?: unknown[] } | undefined)?.cells?.length ?? 0
      return {
        title:    `Table ${rowCount}×${colCount}`,
        subtitle: caption ?? undefined,
      }
    },
  },
})

// ─── Export sub-types (all three must be registered in sanity.config.ts) ──────

// export { tableCell, tableRow }

const paragraphBlock = defineType({
  name: 'paragraphBlock',
  title: 'Paragraph',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'text' },
    prepare({ title }) {
      return { title: '¶ ' + (title?.slice(0, 72) ?? '') }
    },
  },
})

const headingBlock = defineType({
  name: 'headingBlock',
  title: 'Heading',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Heading text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'id',
      title: 'Anchor ID',
      type: 'slug',
      description: 'Used for the table-of-contents href and scroll-to links. Auto-generate from the heading text.',
      options: { source: 'text' },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'text' },
    prepare({ title }) {
      return { title: '## ' + title }
    },
  },
})

const quoteBlock = defineType({
  name: 'quoteBlock',
  title: 'Quote',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Quote text',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'cite',
      title: 'Attribution (optional)',
      type: 'string',
      description: 'e.g. "Anshu Anand" — omit for an anonymous pull-quote.',
    }),
  ],
  preview: {
    select: { title: 'text', subtitle: 'cite' },
    prepare({ title, subtitle }) {
      return {
        title: '" ' + (title?.slice(0, 60) ?? '') + '…"',
        subtitle: subtitle ? '— ' + subtitle : undefined,
      }
    },
  },
})

const imageBlock = defineType({
  name: 'imageBlock',
  title: 'Image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Upload Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Upload an image directly to Sanity (recommended).',
    }),
    defineField({
      name: 'src',
      title: 'Or External Image URL (optional)',
      type: 'url',
      description: 'Optional fallback direct URL (Unsplash, CDN, etc.) if not uploading to Sanity.',
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Caption (optional)',
      type: 'string',
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      const val = value as { image?: unknown; src?: string } | undefined
      if (!val?.image && !val?.src) {
        return 'Upload an image or provide an external image URL.'
      }
      return true
    }),
  preview: {
    select: { title: 'alt', subtitle: 'caption', media: 'image' },
    prepare({ title, subtitle, media }) {
      return { title: '🖼 ' + (title ?? 'Image'), subtitle, media }
    },
  },
})

const videoBlock = defineType({
  name: 'videoBlock',
  title: 'Video',
  type: 'object',
  fields: [
    defineField({
      name: 'video',
      title: 'Upload Video (MP4 / WebM)',
      type: 'file',
      options: { accept: 'video/mp4,video/webm' },
      description: 'Upload short clips or demos directly to Sanity. For long HD videos, use an embed URL below to save bandwidth.',
    }),
    defineField({
      name: 'embedUrl',
      title: 'Or Video Embed URL (YouTube / Vimeo)',
      type: 'url',
      description: 'Paste a YouTube or Vimeo link for long-form video playback.',
    }),
    defineField({
      name: 'poster',
      title: 'Poster / Thumbnail Image (optional)',
      type: 'image',
      options: { hotspot: true },
      description: 'Preview image shown before the uploaded video plays.',
    }),
    defineField({
      name: 'caption',
      title: 'Caption (optional)',
      type: 'string',
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay (muted & looped)',
      type: 'boolean',
      initialValue: false,
      description: 'Enable for short silent clips or GIF-style demos.',
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      const val = value as { video?: unknown; embedUrl?: string } | undefined
      if (!val?.video && !val?.embedUrl) {
        return 'Upload a video file or provide a YouTube/Vimeo embed URL.'
      }
      return true
    }),
  preview: {
    select: { title: 'caption', subtitle: 'embedUrl', media: 'poster' },
    prepare({ title, subtitle, media }) {
      return {
        title: '🎬 ' + (title || 'Video'),
        subtitle: subtitle || 'Uploaded video file',
        media,
      }
    },
  },
})

const listBlock = defineType({
  name: 'listBlock',
  title: 'List',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { title: 'items' },
    prepare({ title }: { title?: string[] }) {
      const items = title ?? []
      return {
        title: '• ' + (items[0] ?? ''),
        subtitle: items.length > 1 ? `+ ${items.length - 1} more item(s)` : undefined,
      }
    },
  },
})


// ─── TOC entry ────────────────────────────────────────────────────────────────

const tocEntry = defineType({
  name: 'tocEntry',
  title: 'TOC entry',
  type: 'object',
  fields: [
    defineField({
      name: 'id',
      title: 'Anchor ID',
      type: 'string',
      description: 'Must match the headingBlock anchor ID this entry points to.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      description: 'Text shown in the table of contents sidebar.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'label', subtitle: 'id' },
  },
})

// ─── Blog post document ───────────────────────────────────────────────────────

export const blogPostSchema = defineType({
  name: 'blogPost',
  title: 'Blog Post',
  type: 'document',
  groups: [
    { name: 'content',  title: 'Content',  default: true },
    { name: 'meta',     title: 'Meta & SEO' },
    { name: 'settings', title: 'Settings' },
  ],
  fields: [
    // ── Identity ──
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required().max(120),
    }),
    // --Views Count --
    defineField({
      name: 'viewsCount',
      title: 'Views count',
      type: 'number',
      group: 'meta',
      description: 'number of views on this blog',
      initialValue: 0,
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'featured',
      title: 'Featured Post',
      type: 'boolean',
      initialValue: false, // Applies automatically to newly created documents
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'settings',
      description: 'Auto-generate from the title. This becomes the URL: /blog/[slug]',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 2,
      group: 'meta',
      description: 'Used in blog listings and Open Graph description.',
      validation: (Rule) => Rule.required().max(200),
    }),

    // ── Taxonomy ──
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'meta',
      options: {
        list: [
          { title: 'Marketing',   value: 'Marketing' },
          { title: 'Branding',    value: 'Branding' },
          { title: 'Copywriting', value: 'Copywriting' },
          { title: 'Strategy',    value: 'Strategy' },
          { title: 'Growth',      value: 'Growth' },
          { title: 'Lifestyle', value: 'Lifestyle' },
          { title: 'Gaming', value: 'Gaming' },
          { title: 'Stuff I Should Know', value: 'Stuff I Should Know' },
        ],
        layout: 'tags',
      },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'meta',
      options: { layout: 'tags' },
    }),

    // ── Author ──
    defineField({
      name: 'author',
      title: 'Author',
      type: 'author',
      group: 'meta',
      validation: (Rule) => Rule.required(),
    }),

    // ── Dates & reading time ──
    defineField({
      name: 'date',
      title: 'Publish date',
      type: 'date',
      group: 'settings',
      options: { dateFormat: 'MMMM D, YYYY' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'readTime',
      title: 'Read time (optional)',
      type: 'string',
      group: 'settings',
      description: 'e.g. "5 min read". Leave empty to auto-calculate from word count.',
    }),

    // ── Cover image ──
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      group: 'content',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text (optional)',
          type: 'string',
          description: 'Defaults to the post title if left empty.',
        }),
      ],
      description: 'Upload the hero image shown at the top of the article and on blog cards.',
      validation: (Rule) => Rule.required(),
    }),
    // ── Table of contents ──
    defineField({
      name: 'toc',
      title: 'Table of contents (optional)',
      type: 'array',
      of: [{ type: 'tocEntry' }],
      group: 'content',
      description: 'Optional manual override. If left empty, the sidebar TOC is auto-generated from Heading blocks.',
    }),

    // ── Content blocks ──
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      group: 'content',
      of: [
        { type: 'paragraphBlock' },
        { type: 'headingBlock'   },
        { type: 'quoteBlock'     },
        { type: 'imageBlock'     },
        { type: 'videoBlock'     },
        { type: 'listBlock' },
        { type: 'tableBlock' },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],

  preview: {
    select: {
      title:    'title',
      subtitle: 'date',
      media:    'coverImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle ?? 'Unpublished',
        media,
      }
    },
  },
})


export {
  tocEntry,
  paragraphBlock,
  headingBlock,
  quoteBlock,
  imageBlock,
  videoBlock,
  listBlock,
  tableCell,
  tableRow,
  tableBlock
}
