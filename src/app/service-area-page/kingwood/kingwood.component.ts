import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { KingwoodserviceComponent } from "../kingwoodservice/kingwoodservice.component";

@Component({
  selector: 'app-kingwood',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, KingwoodserviceComponent],
  templateUrl: './kingwood.component.html',
  styleUrl: './kingwood.component.css'
})
export class KingwoodComponent {

}
