import type { DataCollection } from '@wix/astro/builders';

export const sets = 'faq-sets';
export const items = 'faq-items';

export default [{
  idSuffix: sets,
  displayName: 'FAQ Sets',
  fields: [
    {
      type: 'TEXT',
      displayName: 'Set Name',
      key: 'name',
    }
  ],
  displayField: 'name',
  dataPermissions: {
    itemInsert: 'CMS_EDITOR',
    itemRead: 'ANYONE',
    itemRemove: 'CMS_EDITOR',
    itemUpdate: 'CMS_EDITOR',
  },
  indexes: [
    {
      fields: [
        {
          path: 'name',
          order: 'ASC',
        }
      ],
      unique: true
    }
  ],
  initialData: [],
},{
  idSuffix: items,
  displayName: 'FAQ Items',
  fields: [
    {
      type: 'REFERENCE',
      displayName: 'FAQ Set',
      key: 'set',
      referenceOptions: {
        referencedCollectionId: sets,
      },
      encrypted: false
    },
    {
      key: 'question',
      type: 'TEXT',
      displayName: 'Question',

    },
    {
      key: 'answer',
      type: 'RICH_TEXT',
      displayName: 'Answer',
    },
    {
      key: 'order',
      type: 'NUMBER',
      displayName: 'Order',
    },
    {
      key: 'isPublished',
      type: 'BOOLEAN',
      displayName: 'Is Published',
    },
  ],
  displayField: 'question',
  dataPermissions: {
    itemInsert: 'CMS_EDITOR',
    itemRead: 'ANYONE',
    itemRemove: 'CMS_EDITOR',
    itemUpdate: 'CMS_EDITOR',
  },
  indexes: [
    {
      fields: [{
        path: 'set',
        order: 'ASC',
      },
      {
        path: 'order',
        order: 'ASC',
      }
      ],
      unique: false
    }
  ],
} satisfies DataCollection,
] satisfies DataCollection[];
