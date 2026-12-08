import { Component, ChangeDetectionStrategy } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface DevTool {
  name: string;
  projectId: number;
  tagline: string;
  description: string;
  registry: 'npm' | 'NuGet';
  version: string;
  /** Descargas reportadas por el registro; ver `downloadsLabel` para el periodo. */
  downloads: number;
  downloadsLabel: string;
  install: string;
  registryUrl: string;
  accent: string;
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
      projectId: 13,
      tagline: 'CLI de pruebas de carga HTTP/REST',
      description: 'Define un escenario de carga en JSON, encadena requests extrayendo valores de cada response y mide latencia con ramp-up configurable. Sin escribir scripts.',
      registry: 'npm',
      version: '2.0.4',
      downloads: 1476,
      downloadsLabel: 'descargas en el último año',
      install: 'npm install -g prix-r9',
      registryUrl: 'https://www.npmjs.com/package/prix-r9',
      accent: 'text-error'
    },
    {
      name: 'RMapper',
      projectId: 12,
      tagline: 'Micro mapeador de objetos para .NET',
      description: 'Mapea DTOs y entidades por nombre y tipo usando Reflection, con exclusión por atributo [IgnoreMap]. API mínima, sin configuración ni perfiles.',
      registry: 'NuGet',
      version: '2.1.0',
      downloads: 1828,
      downloadsLabel: 'descargas totales',
      install: 'dotnet add package RMapper',
      registryUrl: 'https://www.nuget.org/packages/RMapper',
      accent: 'text-info'
    }
  ];
}
