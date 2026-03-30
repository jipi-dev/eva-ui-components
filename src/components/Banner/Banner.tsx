import React from 'react';
import withUtilities from '../../utilitiesHOC';
import { PREFIX } from '../../utils/utils';
import type { UtilitiesProps } from '../../types';
import ButtonGhost from '../ButtonGhost/ButtonGhost';
import Illustrations from '../Illustrations/Illustrations';
import './banner.scss';

export type BannerVariant =
  | 'accent-1'
  | 'accent-2'
  | 'accent-3'
  | 'accent-4'
  | 'accent-5'
  | 'accent-6'
  | 'full-image';

export interface BannerProps extends UtilitiesProps {
  /** Variante de color del banner */
  variant: BannerVariant;
  /** Texto pequeño sobre el título */
  overline?: string;
  /** Título principal */
  title?: string;
  /** Descripción del banner (string o nodo React) */
  description?: string | React.ReactNode;
  /** Texto del botón CTA; si está vacío no se renderiza */
  button?: string;
  /** Handler click del botón CTA */
  onButtonClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Disclaimer o texto legal (string o nodo React) */
  disclaimer?: string | React.ReactNode;
  /** Contenido extra al final de banner-content */
  children?: React.ReactNode;
  /** Layout horizontal */
  horizontal?: boolean;
  /** Imagen a la derecha en layout horizontal */
  horizontalRight?: boolean;
  /** Elimina el border-radius */
  noRadius?: boolean;
  /** Usa imageUrl como fondo cover en .banner-image */
  coverImage?: boolean;
  /** URL de imagen para coverImage o full-image */
  imageUrl?: string;
  /** URL de imagen externa que reemplaza la ilustración EVA */
  illustrationImageUrl?: string;
  /** Nombre del ícono de Illustrations EVA */
  illustrationName?: string;
}

/**
 * Banner Component
 *
 * @description Componente de comunicación visual de alto impacto.
 * Soporta ilustraciones EVA, imágenes externas (cover o fondo completo),
 * variantes de color (accent-1 a accent-6 y full-image), y layouts vertical/horizontal.
 *
 * @example
 * ```tsx
 * <Banner
 *   variant="accent-1"
 *   overline="Descuento exclusivo"
 *   title="Tenés un cupón de $80.000 disponible"
 *   button="Usar cupón DESP324"
 *   disclaimer="Cupón válido hasta el 12/12/25"
 * />
 *
 * // Horizontal con imagen a la derecha
 * <Banner variant="accent-2" horizontal horizontalRight title="Volá a donde quieras" button="Ver vuelos" />
 *
 * // Full image
 * <Banner
 *   variant="full-image"
 *   imageUrl="https://media.staticontent.com/media/pictures/4ff164eb-905e-44d4-95f6-48fb52e9b3a7"
 *   title="¡Hasta 50% off en hoteles!"
 *   button="Ver oferta"
 * />
 * ```
 */
const Banner = withUtilities((props: BannerProps) => {
  const {
    className = '',
    variant = 'accent-1',
    overline = '',
    title = '',
    description = '',
    button = '',
    onButtonClick,
    disclaimer = '',
    children = null,
    horizontal = false,
    horizontalRight = false,
    noRadius = false,
    coverImage = false,
    imageUrl = '',
    illustrationImageUrl = '',
    illustrationName = 'money-change',
    ...rest
  } = props;

  const fullImageStyle =
    variant === 'full-image' && imageUrl
      ? { backgroundImage: `url(${JSON.stringify(imageUrl)})` }
      : undefined;

  const coverImageStyle =
    variant !== 'full-image' && coverImage && imageUrl
      ? { backgroundImage: `url(${JSON.stringify(imageUrl)})` }
      : undefined;

  const rootClass = [
    `${PREFIX}-3-banner`,
    className,
    horizontal ? '-horizontal' : '',
    horizontalRight ? '-right' : '',
    noRadius ? '-no-radius' : '',
    coverImage ? '-cover-image' : '',
    variant ? `-${variant}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const isLightVariant = variant === 'accent-5' || variant === 'accent-6';

  return (
    <div className={rootClass} style={fullImageStyle} {...rest}>
      {variant !== 'full-image' && (
        <div className="banner-image" style={coverImageStyle}>
          {!coverImage &&
            (illustrationImageUrl ? (
              <img
                src={illustrationImageUrl}
                alt="Banner"
                className="banner-image-illustration"
              />
            ) : (
              <Illustrations
                version="latest"
                className="banner-image-illustration"
                icon={illustrationName}
              />
            ))}
        </div>
      )}
      <div className="banner-content">
        {overline && <div className="banner-content-overline">{overline}</div>}
        {title && <div className="banner-content-title">{title}</div>}
        {description && (
          <div className="banner-content-description">{description}</div>
        )}
        {button && (
          <ButtonGhost
            size="md"
            variant={isLightVariant ? '' : 'lighten'}
            href="#"
            className="banner-content-button"
            onClick={onButtonClick}
          >
            {button}
          </ButtonGhost>
        )}
        {disclaimer && (
          <div className="banner-content-disclaimer">{disclaimer}</div>
        )}
        {children}
      </div>
    </div>
  );
});

export default Banner;
