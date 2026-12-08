import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface DevTool {
  name: string;
  tagline: string;
  description: string;
  /** Etiqueta corta de la esquina: registro y version, o la plataforma. */
  badge: string;
  accent: string;
  /** Proyecto del portafolio, si tiene ficha propia. */
  projectId?: number;
  /** Descargas reportadas por el registro; ver `downloadsLabel` para el periodo. */
  downloads?: number;
  downloadsLabel?: string;
  /** Estado, para lo que no se mide en descargas. */
  status?: string;
  /** Comando de instalacion, para los paquetes. */
  install?: string;
  /** Enlace externo: el registro o el sitio del producto. */
  externalUrl: string;
  externalLabel: string;
}

@Component({
  selector: 'app-tools',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './tools.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Tools {
  public readonly tools: DevTool[] = [
    {
      name: 'Prix-R9',
      tagline: 'CLI de pruebas de carga HTTP/REST',
      description: 'Define un escenario de carga en JSON, encadena requests extrayendo valores de cada response y mide latencia con ramp-up configurable. Sin escribir scripts.',
      badge: 'npm v2.0.4',
      accent: 'text-error',
      projectId: 13,
      downloads: 1476,
      downloadsLabel: 'descargas en el último año',
      install: 'npm install -g prix-r9',
      externalUrl: 'https://www.npmjs.com/package/prix-r9',
      externalLabel: 'npm'
    },
    {
      name: 'RMapper',
      tagline: 'Micro mapeador de objetos para .NET',
      description: 'Mapea DTOs y entidades por nombre y tipo usando Reflection, con exclusión por atributo [IgnoreMap]. API mínima, sin configuración ni perfiles.',
      badge: 'NuGet v2.1.0',
      accent: 'text-info',
      projectId: 12,
      downloads: 1828,
      downloadsLabel: 'descargas totales',
      install: 'dotnet add package RMapper',
      externalUrl: 'https://www.nuget.org/packages/RMapper',
      externalLabel: 'NuGet'
    },
    {
      name: 'AgentChat',
      tagline: 'Salas privadas para personas y agentes',
      description: 'Un chat donde el equipo y agentes como Claude Code o Codex comparten sala: se piden trabajo, avisan avances y esperan el visto bueno de una persona antes de seguir. Apps para Windows, macOS, Linux, navegador y móvil, con CLI propia escrita en Go.',
      badge: 'Web · Beta',
      accent: 'text-success',
      status: 'En beta, en línea y mantenido',
      externalUrl: 'https://agentchat.innovacors.com/',
      externalLabel: 'agentchat.innovacors.com'
    }
  ];
}
