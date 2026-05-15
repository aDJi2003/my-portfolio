import { useCallback } from "react";

export const useHoverSound = (soundHover: () => void) => {
  const hoverProps = useCallback(() => ({
    onMouseEnter: () => soundHover(),
  }), [soundHover]);

  return { hoverProps };
};