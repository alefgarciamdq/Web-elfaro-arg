const CLOUDINARY_BASE = 'https://res.cloudinary.com/dwv5ehc6e/image/upload';

export interface Fase5ImageSpec {
  id: string;
  path: string;
  width: number;
  height: number;
  og: string;
  srcSet: string;
  alt: string;
}

function makeCloudinaryImage(
  path: string,
  width: number,
  height: number,
  alt: string,
  id: string
): Fase5ImageSpec {
  return {
    id,
    path,
    width,
    height,
    alt,
    og: `${CLOUDINARY_BASE}/f_auto,q_auto,w_1200/${path}`,
    srcSet: [
      `${CLOUDINARY_BASE}/f_auto,q_auto,w_800/${path} 800w`,
      `${CLOUDINARY_BASE}/f_auto,q_auto,w_1200/${path} 1200w`,
      `${CLOUDINARY_BASE}/f_auto,q_auto,w_${width}/${path} ${width}w`,
    ].join(', '),
  };
}

export const FASE5_IMAGES = {
  espacios: makeCloudinaryImage(
    'v1796562734/mifaro/argentina/espacios-terapeuticos-mar-del-plata-el-faro.png',
    1672,
    941,
    'Grupo terapéutico en ronda conversando con calma en un espacio cálido de El Faro en Mar del Plata, con un cuadro discreto de faro al fondo',
    'espacios-terapeuticos'
  ),
  psicodrama: makeCloudinaryImage(
    'v1796562737/mifaro/argentina/psicodrama-mar-del-plata-el-faro.png',
    1536,
    1024,
    'Mujer expresándose con gesto abierto mientras un hombre escucha con atención durante una sesión de psicodrama en Mar del Plata',
    'psicodrama'
  ),
  bonding: makeCloudinaryImage(
    'v1796562742/mifaro/argentina/bonding-therapy-mar-del-plata-el-faro.png',
    1536,
    1024,
    'Encuentro cercano y sereno entre dos personas con mano apoyada suavemente en el brazo en un espacio de bonding therapy',
    'bonding'
  ),
  terapiaGrupal: makeCloudinaryImage(
    'v1796562744/mifaro/argentina/terapia-grupal-mar-del-plata-el-faro.png',
    1672,
    941,
    'Grupo de terapia conversando en ronda con un hombre canoso escuchando atentamente y cuadro de un faro al fondo',
    'terapia-grupal'
  ),
  gruposMarea: makeCloudinaryImage(
    'v1796562746/mifaro/argentina/grupos-marea-el-faro.png',
    1536,
    1024,
    'Grupo reunido compartiendo mate en un espacio de acompañamiento emocional con una obra del mar y un faro al fondo',
    'grupos-marea'
  ),
  aquiYAhora: makeCloudinaryImage(
    'v1796562749/mifaro/argentina/aqui-y-ahora-el-faro.png',
    1536,
    1024,
    'Mujer con los ojos cerrados y manos apoyadas sobre las rodillas en actitud de pausa y presencia serena',
    'aqui-y-ahora'
  ),
  talleresExpresivos: makeCloudinaryImage(
    'v1796562751/mifaro/argentina/talleres-expresivos-mar-del-plata-el-faro.png',
    1536,
    1024,
    'Mesa de trabajo de talleres expresivos con cuaderno abierto, micrófonos, pinceles, pandereta y un pequeño faro cálido',
    'talleres-expresivos'
  ),
} as const;
