import { useCallback, useEffect, useRef, useState } from 'react';

export function useToast(duration = 2800) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const dismiss = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  const showToast = useCallback(
    (message, variant = 'success') => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setToast({ message, variant, id: Date.now() });
      timerRef.current = setTimeout(() => {
        setToast(null);
      }, duration);
    },
    [duration]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { toast, showToast, dismiss };
}
