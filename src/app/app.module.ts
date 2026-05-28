import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { BrowserModule } from '@angular/platform-browser';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './user-input/user-input.component';
import { InvestmentResultComponent } from './investment-result/investment-result.component';

@NgModule({
    declarations: [AppComponent , UserInputComponent, InvestmentResultComponent , HeaderComponent],
    imports: [FormsModule , BrowserModule],
    bootstrap: [AppComponent]
})

export class AppModule { }