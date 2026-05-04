import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { AtascocitaserviceComponent } from "../atascocitaservice/atascocitaservice.component";

@Component({
  selector: 'app-atascocita',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, AtascocitaserviceComponent],
  templateUrl: './atascocita.component.html',
  styleUrl: './atascocita.component.css'
})
export class AtascocitaComponent {

}
