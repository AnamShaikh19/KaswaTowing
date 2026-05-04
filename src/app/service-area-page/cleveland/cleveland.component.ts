import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ClevelandserviceComponent } from "../clevelandservice/clevelandservice.component";

@Component({
  selector: 'app-cleveland',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, ClevelandserviceComponent],
  templateUrl: './cleveland.component.html',
  styleUrl: './cleveland.component.css'
})
export class ClevelandComponent {

}
