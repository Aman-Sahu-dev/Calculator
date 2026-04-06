package com.example.calculator.CalculatorApi;
import org.springframework.stereotype.Service;
@Service
public class CalculationService {
    private final CalculationRepository calculationRepository;

    public  CalculationService(CalculationRepository calculationRepository){
        this.calculationRepository = calculationRepository;
    }
    public Calculation perform(double n1 , double n2 , String ex,Sessions session){
        double result = 0.0;
        switch (ex){
            case "+" -> result = n1+n2;
            case "-"-> result = n1-n2;
            case "x"-> result = n1*n2;
            case "/" -> result = n1/n2;
            default -> throw new RuntimeException("INVALID OPERATOR!" + ex);
        }
        Calculation calculation = new Calculation();
        calculation.setSession(session);
        calculation.setExpression(n1 +" "+ex+" "+n2);
        calculation.setResult(result);
        return calculationRepository.save(calculation);
    }




}
