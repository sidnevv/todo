import { useCallback, useEffect, useState } from 'react';

type SetValue<T> = (value: T | ((prevValue: T) => T)) => void;

export const useLocalStorage = <T>(key: string, initialValue: T): [T, SetValue<T>] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);

      if (item === null) {
        return initialValue;
      }

      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue: SetValue<T> = useCallback(
    (value) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);

        if (valueToStore === null) {
          localStorage.removeItem(key);
        } else {
          localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue],
  );

  useEffect(() => {
    const handleStoreChange = (event: StorageEvent) => {
      if (event.key !== key) return;

      try {
        if (event.newValue === null) {
          setStoredValue(initialValue);
        } else {
          const parsedValue = JSON.parse(event.newValue) as T;
          setStoredValue(parsedValue);
        }
      } catch (error) {
        console.error(`Error handling storage change for key "${key}":`, error);
        setStoredValue(initialValue);
      }
    };

    window.addEventListener('storage', handleStoreChange);

    return () => {
      window.removeEventListener('storage', handleStoreChange);
    };
  }, [key, initialValue]);

  return [storedValue, setValue];
};
