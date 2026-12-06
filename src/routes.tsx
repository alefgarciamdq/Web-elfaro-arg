import React from 'react';
import { RouteObject } from 'react-router-dom';
import App from './App';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        lazy: async () => {
          const { default: Home } = await import('./components/Home');
          return { Component: Home };
        }
      },
      {
        path: 'adicciones-mar-del-plata',
        lazy: async () => {
          const { default: AdiccionesMarDelPlata } = await import('./components/AdiccionesMarDelPlata');
          return { Component: AdiccionesMarDelPlata };
        }
      },
      {
        path: 'psicologo-mar-del-plata',
        lazy: async () => {
          const { default: PsicologoMarDelPlata } = await import('./components/PsicologoMarDelPlata');
          return { Component: PsicologoMarDelPlata };
        }
      },
      {
        path: 'como-pedir-ayuda-psicologia-mar-del-plata',
        lazy: async () => {
          const { default: ComoPedirAyudaPsicologiaMarDelPlata } = await import('./components/ComoPedirAyudaPsicologiaMarDelPlata');
          return { Component: ComoPedirAyudaPsicologiaMarDelPlata };
        }
      },
      {
        path: 'terapia-familiar-mar-del-plata',
        lazy: async () => {
          const { default: TerapiaFamiliarMarDelPlata } = await import('./components/TerapiaFamiliarMarDelPlata');
          return { Component: TerapiaFamiliarMarDelPlata };
        }
      },
      {
        path: 'terapia-pareja-mar-del-plata',
        lazy: async () => {
          const { default: TerapiaParejaMarDelPlata } = await import('./components/TerapiaParejaMarDelPlata');
          return { Component: TerapiaParejaMarDelPlata };
        }
      },
      {
        path: 'espacios-terapeuticos-mar-del-plata',
        lazy: async () => {
          const { default: EspaciosTerapeuticosMarDelPlata } = await import('./components/EspaciosTerapeuticosMarDelPlata');
          return { Component: EspaciosTerapeuticosMarDelPlata };
        }
      },
      {
        path: 'psicodrama-mar-del-plata',
        lazy: async () => {
          const { default: PsicodramaMarDelPlata } = await import('./components/PsicodramaMarDelPlata');
          return { Component: PsicodramaMarDelPlata };
        }
      },
      {
        path: 'bonding-mar-del-plata',
        lazy: async () => {
          const { default: BondingMarDelPlata } = await import('./components/BondingMarDelPlata');
          return { Component: BondingMarDelPlata };
        }
      },
      {
        path: 'terapia-grupal-mar-del-plata',
        lazy: async () => {
          const { default: TerapiaGrupalMarDelPlata } = await import('./components/TerapiaGrupalMarDelPlata');
          return { Component: TerapiaGrupalMarDelPlata };
        }
      },
      {
        path: 'talleres-terapeuticos-mar-del-plata',
        lazy: async () => {
          const { default: TalleresTerapeuticosMarDelPlata } = await import('./components/TalleresTerapeuticosMarDelPlata');
          return { Component: TalleresTerapeuticosMarDelPlata };
        }
      },
      {
        path: 'asociacion',
        lazy: async () => {
          const { default: Asociacion } = await import('./components/Asociacion');
          return { Component: Asociacion };
        }
      },
      {
        path: 'historia',
        lazy: async () => {
          const { default: Historia } = await import('./components/Historia');
          return { Component: Historia };
        }
      },
      {
        path: 'quienes-lo-hacemos',
        lazy: async () => {
          const { default: QuienesSomos } = await import('./components/QuienesSomos');
          return { Component: QuienesSomos };
        }
      },
      {
        path: 'contacto',
        lazy: async () => {
          const { default: Contacto } = await import('./components/Contacto');
          return { Component: Contacto };
        }
      },
      {
        path: 'aviso-legal',
        lazy: async () => {
          const { default: AvisoLegal } = await import('./components/AvisoLegal');
          return { Component: AvisoLegal };
        }
      },
      {
        path: 'privacidad',
        lazy: async () => {
          const { default: Privacidad } = await import('./components/Privacidad');
          return { Component: Privacidad };
        }
      },
      {
        path: 'cookies',
        lazy: async () => {
          const { default: Cookies } = await import('./components/Cookies');
          return { Component: Cookies };
        }
      },
      {
        path: 'voces',
        lazy: async () => {
          const { default: VocesHub } = await import('./components/VocesHub');
          return { Component: VocesHub };
        }
      },
      {
        path: 'voces/maria-hijo-adicciones-mar-del-plata',
        lazy: async () => {
          const { default: VozMariaHijoAdicciones } = await import('./components/VozMariaHijoAdicciones');
          return { Component: VozMariaHijoAdicciones };
        }
      },
      {
        path: 'voces/andres-adicciones-mar-del-plata',
        lazy: async () => {
          const { default: VozAndresAdicciones } = await import('./components/VozAndresAdicciones');
          return { Component: VozAndresAdicciones };
        }
      },
      {
        path: 'voces/carlos-hija-adicciones-mar-del-plata',
        lazy: async () => {
          const { default: VozCarlosHijaAdicciones } = await import('./components/VozCarlosHijaAdicciones');
          return { Component: VozCarlosHijaAdicciones };
        }
      },
      {
        path: 'lecturas',
        lazy: async () => {
          const { default: LecturasHub } = await import('./components/LecturasHub');
          return { Component: LecturasHub };
        }
      },
      {
        path: 'lecturas/como-saber-cuando-un-consumo-se-volvio-problematico',
        lazy: async () => {
          const { default: ArticuloConsumoProblematico } = await import('./components/ArticuloConsumoProblematico');
          return { Component: ArticuloConsumoProblematico };
        }
      },
      {
        path: 'lecturas/cuando-las-adicciones-organizan-la-vida-familiar',
        lazy: async () => {
          const { default: ArticuloAdiccionesFamilia } = await import('./components/ArticuloAdiccionesFamilia');
          return { Component: ArticuloAdiccionesFamilia };
        }
      },
      {
        path: '*',
        lazy: async () => {
          const { default: NotFound } = await import('./components/NotFound');
          return { Component: NotFound };
        }
      },
    ],
  },
];

