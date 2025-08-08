import React from 'react';

type TRadioUnCheckProps = {
  children?: React.ReactNode;
};

const TRadioUnCheck = (props: TRadioUnCheckProps) => {
  return (
    <>
      <input type="radio" readOnly style={{ marginRight: 4 }} />
      {props.children ?? <span>Unchecked</span>}
    </>
  );
};

TRadioUnCheck.displayName = 'ThemeRadio.RadioUnCheck';

export { TRadioUnCheck };
