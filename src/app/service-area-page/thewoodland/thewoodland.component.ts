import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ThewoodlandserviceComponent } from "../thewoodlandservice/thewoodlandservice.component";

@Component({
  selector: 'app-thewoodland',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, ThewoodlandserviceComponent],
  templateUrl: './thewoodland.component.html',
  styleUrl: './thewoodland.component.css'
})
export class ThewoodlandComponent {

}
