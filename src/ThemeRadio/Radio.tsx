import React, { useState, useRef } from 'react';
import { useThemeRadioContext } from './ThemeRadio';
import { TRadioChecked } from './RadioChecked';
import { TRadioUnCheck } from './RadioUnCheck';
import { TRadioDisable } from './RadioDisable';

type TRadioProps<T = string> = {
  value: T;
  children?: React.ReactNode;
  checked?: boolean | null;
  defaultChecked?: boolean | null;
  disabled?: boolean | null;
  onChange?: (checked: boolean) => void;
  inputClassName?: string;
  inputStyle?: React.CSSProperties;
  wrapperClassName?: string;
  wrapperStyle?: React.CSSProperties;
  inputProps?: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'checked' | 'defaultChecked' | 'onChange' | 'value' | 'disabled'>;
} & Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'>;

const Radio = <T = string>(props: TRadioProps<T>) => {
  const { value: selected, setValue, disabled: groupDisabled, isSingle } = useThemeRadioContext<T>();
  
  const isDisabled = groupDisabled || props.disabled;
  const [internalChecked, setInternalChecked] = useState<boolean>(props.defaultChecked ?? false);
  
  const isChecked = props.checked !== null && props.checked !== undefined
    ? props.checked 
    : isSingle 
      ? internalChecked 
      : selected === props.value;
  
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCheck = () => {
    if (isDisabled) return;
    
    if (isSingle) {
      const nextState = !isChecked;
      if (props.checked === null || props.checked === undefined) {
        setInternalChecked(nextState);
      }
      setValue(nextState ? props.value : null);
      if (props.onChange) props.onChange(nextState);
    } else {
      setValue(props.value);
      if (props.onChange) props.onChange(true);
    }
  };

  const childrenArray = React.Children.toArray(props.children);
  const findSlot = (Component: React.ElementType) =>
    childrenArray.find(
      (child) => React.isValidElement(child) && child.type === Component
    );

  const renderSlot = () => {
    if (childrenArray.length === 0) {
      if (isDisabled) {
        return (
          <div className="flex items-center gap-2">
            <input
              type="radio"
              disabled
              checked={false}
              className={props.inputClassName}
              style={props.inputStyle}
              {...props.inputProps}
            />
            <span>Disabled</span>
          </div>
        );
      }
      return (
        <div className="flex items-center gap-2">
          <input
            type="radio"
            checked={isChecked}
            readOnly
            ref={inputRef}
            className={props.inputClassName}
            style={props.inputStyle}
            onChange={() => {}}
            {...props.inputProps}
          />
          <span>{isChecked ? 'Checked' : 'Unchecked'}</span>
        </div>
      );
    }

    if (isDisabled && findSlot(TRadioDisable)) return findSlot(TRadioDisable);
    if (isChecked && findSlot(TRadioChecked)) return findSlot(TRadioChecked);
    if (!isChecked && findSlot(TRadioUnCheck)) return findSlot(TRadioUnCheck);

    return (
      <input
        type="radio"
        checked={isChecked}
        readOnly
        disabled={isDisabled ?? undefined}
        ref={inputRef}
        className={props.inputClassName}
        style={props.inputStyle}
        onChange={() => {}}
        {...props.inputProps}
      />
    );
  };

  const { 
    value, children, checked, defaultChecked, disabled, onChange, 
    inputClassName, inputStyle, wrapperClassName, wrapperStyle, inputProps, 
    ...restDiv 
  } = props;

  return (
    <div
      {...restDiv}
      onClick={isDisabled ? undefined : handleCheck}
      className={props.wrapperClassName ?? restDiv.className}
      style={{ 
        cursor: isDisabled ? 'not-allowed' : 'pointer', 
        ...(props.wrapperStyle || {}), 
        ...(restDiv.style || {}) 
      }}
      role={isSingle ? 'checkbox' : 'radio'}
      aria-checked={isChecked}
      aria-disabled={isDisabled ? true : undefined}
    >
      {renderSlot()}
    </div>
  );
};

Radio.displayName = 'ThemeRadio.Radio';

export { Radio };