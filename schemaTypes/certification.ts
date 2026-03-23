import {defineField, defineType} from 'sanity'

export const certification = defineType({
  name: 'certification',
  title: 'Certificación',
  type: 'document',
  fields: [
    defineField({
      name: 'label',
      title: 'Etiqueta (Nombre)',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
    }),
    defineField({
      name: 'emoji',
      title: 'Emoji / Icono',
      type: 'string',
    }),
  ],
})
