import { Component, EventEmitter, Output } from '@angular/core';
import { userInput } from '../bo/userInput';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  initialInvestment  = 0 ;
  annualInvestment  = 0;
  expectedReturn = 0;
  duration = 0;

  @Output() user_Input =  new EventEmitter<userInput>();
  
  constructor(private investmentService : InvestmentService){}

  calculate(){
    const UserInput : userInput = {
        initialInvestment : this.initialInvestment,
        annualInvestment : this.annualInvestment,
        expectedReturn :  this.expectedReturn,
        duration : this.duration
    }
    
    this.investmentService.calculateInvestmentResults(UserInput.initialInvestment ,UserInput.annualInvestment ,UserInput.expectedReturn ,UserInput.duration)
  }
}
