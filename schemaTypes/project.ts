import {defineField, defineType} from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Proyecto',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          {title: 'Industrial', value: 'Industrial'},
          {title: 'Arquitectónico', value: 'Arquitectónico'},
          {title: 'Marino', value: 'Marino'},
          {title: 'Aeroespacial', value: 'Aeroespacial'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Destacado',
      description: 'Si se marca, este proyecto aparecerá en la sección principal del Portafolio y como tarjeta grande en la Galería.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'client',
      title: 'Cliente',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Ubicación',
      type: 'string',
    }),
    defineField({
      name: 'duration',
      title: 'Duración',
      type: 'string',
    }),
    defineField({
      name: 'engineeringHours',
      title: 'Horas de Ingeniería',
      type: 'string',
    }),
    defineField({
      name: 'year',
      title: 'Año',
      type: 'string',
    }),
    defineField({
      name: 'tags',
      title: 'Etiquetas (Tags)',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        layout: 'tags'
      }
    }),
    defineField({
      name: 'overview',
      title: 'Descripción General',
      type: 'text',
    }),
    defineField({
      name: 'heroImage',
      title: 'Imagen Principal (Hero)',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'galleryImages',
      title: 'Galería de Imágenes',
      type: 'array',
      of: [{type: 'image'}],
      options: {
        layout: 'grid',
      },
    }),
    defineField({
      name: 'specs',
      title: 'Especificaciones',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'label', title: 'Etiqueta', type: 'string'},
            {name: 'value', title: 'Valor', type: 'string'},
          ],
        },
      ],
    }),
    defineField({
      name: 'challenges',
      title: 'Desafíos / Logros',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'icon', title: 'Icono (Emoji)', type: 'string'},
            {name: 'title', title: 'Título', type: 'string'},
            {name: 'description', title: 'Descripción', type: 'text'},
          ],
        },
      ],
    }),
  ],
})
