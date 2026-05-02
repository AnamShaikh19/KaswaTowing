import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-cleveland',
  imports: [HeaderComponent,
      QuoteFormComponent,
      CoverageComponent,
      FooterComponent],
  templateUrl: './cleveland.component.html',
  styleUrl: './cleveland.component.css'
})
export class ClevelandComponent {

}
