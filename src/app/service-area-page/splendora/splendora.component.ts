import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-splendora',
  imports: [HeaderComponent,
      QuoteFormComponent,
      CoverageComponent,
      FooterComponent],
  templateUrl: './splendora.component.html',
  styleUrl: './splendora.component.css'
})
export class SplendoraComponent {

}
