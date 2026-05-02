import { Component } from '@angular/core';
import { Router,RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { QuoteFormComponent } from './components/quote-form/quote-form.component';
import { CoverageComponent } from './components/coverage/coverage.component';
import { ServicesComponent } from './components/services/services.component';
import { FooterComponent } from './components/footer/footer.component';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [FormsModule,RouterOutlet,
    HeaderComponent,
    HeroComponent,
    QuoteFormComponent,
    CoverageComponent,
    ServicesComponent,
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Kaswa Towing Houston | 24/7 Roadside Assistance';
  constructor(public router: Router) {}
}
