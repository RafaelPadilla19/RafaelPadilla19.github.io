import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioService, Project } from '../../../core/services/portfolio.service';
import { ProjectCard } from '../../../shared/components/project-card/project-card';

/** Ids de los paquetes publicados: ya tienen su propia seccion, no se repiten aqui. */
const TOOL_IDS = [12, 13];

@Component({
  selector: 'app-featured',
  imports: [ProjectCard, RouterLink],
  templateUrl: './featured.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Featured {
  private readonly portfolio = inject(PortfolioService);

  public readonly projects = computed<Project[]>(() =>
    this.portfolio.professionalProjects().filter((p) => !TOOL_IDS.includes(p.id))
  );
}
