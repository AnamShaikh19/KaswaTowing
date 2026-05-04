import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';
import { CoverageComponent } from '../../components/coverage/coverage.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { HuffmanserviceComponent } from "../huffmanservice/huffmanservice.component";

@Component({
  selector: 'app-huffman',
  imports: [HeaderComponent,
    QuoteFormComponent,
    CoverageComponent,
    FooterComponent, HuffmanserviceComponent],
  templateUrl: './huffman.component.html',
  styleUrl: './huffman.component.css'
})
export class HuffmanComponent {

}
