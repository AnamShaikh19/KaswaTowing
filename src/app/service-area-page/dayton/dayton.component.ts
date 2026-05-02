import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-dayton',
  imports: [HeaderComponent,
      QuoteFormComponent,
      CoverageComponent,
      FooterComponent],
  templateUrl: './dayton.component.html',
  styleUrl: './dayton.component.css'
})
export class DaytonComponent {

}
