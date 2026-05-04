import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { HumbleserviceComponent } from "../humbleservice/humbleservice.component";


@Component({
  selector: 'app-humble',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, HumbleserviceComponent],
  templateUrl: './humble.component.html',
  styleUrl: './humble.component.css'
})
export class HumbleComponent {

}
