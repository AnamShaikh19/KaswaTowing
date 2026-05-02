import { Routes } from '@angular/router';

import { HumbleComponent } from './service-area-page/humble/humble.component';
import { AtascocitaComponent } from './service-area-page/atascocita/atascocita.component';
import { KingwoodComponent } from './service-area-page/kingwood/kingwood.component';
import { PorterComponent } from './service-area-page/porter/porter.component';
import { SpringComponent } from './service-area-page/spring/spring.component';
import { HuffmanComponent } from './service-area-page/huffman/huffman.component';
import { SplendoraComponent } from './service-area-page/splendora/splendora.component';
import { ClevelandComponent } from './service-area-page/cleveland/cleveland.component';
import { DaytonComponent } from './service-area-page/dayton/dayton.component';
import { ThewoodlandComponent } from './service-area-page/thewoodland/thewoodland.component';

export const routes: Routes = [
  { path: 'humble', component: HumbleComponent },
  { path: 'atascocita', component: AtascocitaComponent },
  { path: 'kingwood', component: KingwoodComponent },
  { path: 'porter', component: PorterComponent },
  { path: 'spring', component: SpringComponent },
  { path: 'huffman', component: HuffmanComponent },
  { path: 'splendora', component: SplendoraComponent },
  { path: 'cleveland', component: ClevelandComponent },
  { path: 'dayton', component: DaytonComponent },
  { path: 'thewoodland', component: ThewoodlandComponent },
];
