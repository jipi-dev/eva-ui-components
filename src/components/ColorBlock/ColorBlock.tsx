import React from 'react';
import withUtilities from '../../utilitiesHOC';
import { PREFIX } from '../../utils/utils';
import type { UtilitiesProps } from '../../types';
import './color-block.scss';

export type ColorBlockVariant = 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4';

export interface ColorBlockProps extends UtilitiesProps {
  /** Variante de color del fondo. Aplica la variable CSS correspondiente. */
  variant: ColorBlockVariant;
  /** Título del header. Se renderiza con estilo h3. */
  title?: string;
  /** Descripción del header. Acepta texto o nodos React. */
  description?: React.ReactNode;
  /** Elimina el border-radius del fondo (útil para layouts full-bleed). */
  noRadius?: boolean;
  /** El fondo ocupa el 100% de la altura en lugar del 70% por defecto. */
  contained?: boolean;
  children?: React.ReactNode;
}

/**
 * Color Block Component
 *
 * @description Superficie secundaria con fondo de color contrastante que destaca contenido
 * con un header (título + descripción) y un carousel horizontal de items custom.
 *
 * @example
 * ```tsx
 * <ColorBlock variant="accent-1" title="Promociones" description="Deslizá para ver más.">
 *   <Card>Contenido</Card>
 * </ColorBlock>
 * ```
 */
const ColorBlock = withUtilities((props: ColorBlockProps) => {
  const {
    className = '',
    variant,
    title = '',
    description = '',
    noRadius = false,
    contained = false,
    children,
    ...rest
  } = props;

  const carouselItems = React.Children.toArray(children).filter(Boolean);

  const rootClass = [
    `${PREFIX}-3-color-block`,
    className,
    variant ? `-${variant}` : '',
    noRadius ? '-no-radius' : '',
    contained ? '-contained' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClass} {...rest}>
      <div className="color-block-header">
        <div className="color-block-title">{title}</div>
        <div className="color-block-description">{description}</div>
      </div>
      <div className="color-block-carousel">
        {carouselItems.map((item, index) => (
          <div
            className="color-block-carousel-item"
            key={React.isValidElement(item) && item.key != null ? item.key : `color-block-item-${index}`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
});

export default ColorBlock;
