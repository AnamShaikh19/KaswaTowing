import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { SpringserviceComponent } from "../springservice/springservice.component";

@Component({
  selector: 'app-spring',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, SpringserviceComponent],
  templateUrl: './spring.component.html',
  styleUrl: './spring.component.css'
})
export class SpringComponent {

}
