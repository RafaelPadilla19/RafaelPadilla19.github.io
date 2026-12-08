import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Hero } from './components/hero';
import { About } from './components/about';
import { Featured } from './components/featured';
import { Tools } from './components/tools';
import { Experience } from './components/experience';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-home',
  imports: [Hero, Featured, About, Tools, Experience],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export default class Home {
  constructor() {
    inject(SeoService).update({
      title: 'Senior Software Engineer',
      description: 'Senior Software Engineer con +5 años en backend y full stack: core bancario, motores de decisión crediticia, ERP multipaís y facturación electrónica. .NET, Python, Node, Go, Angular, Azure y GCP.',
      path: ''
    });
  }
}
