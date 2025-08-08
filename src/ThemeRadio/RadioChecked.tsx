import React from 'react';

type TRadioCheckedProps = {
  children?: React.ReactNode;
};

const TRadioChecked = (props: TRadioCheckedProps) => {
  return (
    <>
      <input type="radio" checked readOnly style={{ marginRight: 4 }} />
      {props.children ?? <span>Checked</span>}
    </>
  );
};

TRadioChecked.displayName = 'ThemeRadio.RadioChecked';

export { TRadioChecked };
