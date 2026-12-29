import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'homeImage',
  title: 'Imagen del Home',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Imagen',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: Rule => Rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Texto alternativo',
      type: 'string',
      validation: Rule => Rule.required(),
    }),
  ],
  preview: {
    select: {
      media: 'image',
      subtitle: 'alt',
    },
    prepare({ media, subtitle }) {
      return {
        title: 'Imagen del Home',
        subtitle,
        media,
      };
    },
  },
});