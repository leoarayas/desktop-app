import { Collection } from 'immutable';
import * as React from 'react';
import { fontMixin } from '../../utils/fontMixin';
import ListItem, { ListItemType } from './ListItem';

const STYLE = {
  container: {} as React.CSSProperties,
  title: {
    ...fontMixin(12, 600),
    margin: '20px 0 10px',
    textTransform: 'uppercase' as const,
  },
  itemsWrapper: {} as React.CSSProperties,
};

type Props = {
  title?: string,
  iconSize?: number,
  items: Collection<number, ListItemType>,
};

export default function List({ title, items, iconSize }: Props) {
  return (
    <div style={STYLE.container}>
      {title && <div style={STYLE.title}>{title}</div>}

      <ul style={STYLE.itemsWrapper}>
        { items.map((item: ListItemType) =>
          <ListItem key={item.id} iconSize={iconSize} item={item} />
        )}
      </ul>
    </div>
  );
}