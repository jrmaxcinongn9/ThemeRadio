import React from 'react';

type TLabelProps = {
  children?: React.ReactNode;
};

const TLabel = (props: TLabelProps) => {
  return <div>{props.children}</div>;
};

export { TLabel };