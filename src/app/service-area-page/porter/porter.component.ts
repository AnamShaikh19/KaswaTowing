import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { PorterserviceComponent } from "../porterservice/porterservice.component";

@Component({
  selector: 'app-porter',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, PorterserviceComponent],
  templateUrl: './porter.component.html',
  styleUrl: './porter.component.css'
})
export class PorterComponent {

}
