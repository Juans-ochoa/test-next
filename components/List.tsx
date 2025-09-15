import React, { ComponentType } from 'react';

type ListProps<T, TItemProps = Record<string, unknown>> = {
  sourceName: string;
  items: Array<T>;
  ItemComponent: ComponentType<TItemProps & { [k: string]: T }>;
  className: string;
};

type TComponentList = <T, TProps = Record<string, unknown>>(
  props: ListProps<T, TProps>,
) => React.ReactNode;

const List: TComponentList = <T, TItemProps>({
  items,
  ItemComponent,
  className,
  sourceName,
}: ListProps<T, TItemProps>) => {
  return (
    <ul className={className}>
      {items.map((item, index: number) => {
        const props = { [sourceName]: item } as TItemProps & { [k: string]: T };
        return <ItemComponent key={sourceName + `${index}`} {...props} />;
      })}
    </ul>
  );
};

export default List;
