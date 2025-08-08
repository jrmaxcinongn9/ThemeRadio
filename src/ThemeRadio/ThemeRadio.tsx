import React, { createContext, useContext, useState, useMemo } from 'react';
import type { ReactNode } from 'react';

type TThemeRadioProps<T = string> = {
  defaultValue?: T;
  onChange?: (value: T | null) => void;
  children: ReactNode;
  disabled?: boolean | null;
};

type TThemeRadioContext<T = string> = {
  value: T | null;
  setValue: (value: T | null) => void;
  disabled?: boolean | null;
  isSingle: boolean;
};

const ThemeRadioContext = createContext<TThemeRadioContext<any> | null>(null);

const useThemeRadioContext = <T = string>() => {
  const ctx = useContext(ThemeRadioContext) as TThemeRadioContext<T> | null;
  if (!ctx) throw new Error('Must be used within <ThemeRadio>');
  return ctx;
};

const ThemeRadio = <T = string>(props: TThemeRadioProps<T>) => {
  const [value, setValue] = useState<T | null>(props.defaultValue ?? null);

  const radios = React.Children.toArray(props.children).filter(
    (child) => 
      React.isValidElement(child) && 
      child.type && 
      (child.type as React.ComponentType).displayName === 'ThemeRadio.Radio'
  );

  const isSingle = radios.length === 1;

  const contextValue = useMemo(() => ({
    value,
    setValue: (val: T | null) => {
      setValue(val);
      if (props.onChange) props.onChange(val);
    },
    disabled: props.disabled ?? null,
    isSingle,
  }), [value, props.disabled, isSingle, props.onChange]);

  return (
    <ThemeRadioContext.Provider value={contextValue}>
      {props.children}
    </ThemeRadioContext.Provider>
  );
};

export { useThemeRadioContext, ThemeRadio };