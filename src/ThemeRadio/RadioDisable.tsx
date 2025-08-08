import React from 'react';

type TRadioDisableProps = {
  children?: React.ReactNode;
};

const TRadioDisable = (props: TRadioDisableProps) => {
  return (
    <>
      <input type="radio" disabled readOnly style={{ marginRight: 4 }} />
      {props.children ?? <span>Disabled</span>}
    </>
  );
};

TRadioDisable.displayName = 'ThemeRadio.RadioDisable';

export { TRadioDisable };
