import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
}) {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const reducedMotion = usePrefersReducedMotion();

  const isVisible = reducedMotion || isInView;

  return (
    <Component
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionDelay: `${delay}ms`,
            }
      }
      className={`transform-gpu transition-[opacity,transform] duration-300 ease-out will-change-[opacity,transform] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
      } ${className}`}
    >
      {children}
    </Component>
  );
}
