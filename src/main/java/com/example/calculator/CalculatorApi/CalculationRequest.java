package com.example.calculator.CalculatorApi;

import lombok.Data;

@Data
public class CalculationRequest {
    private  double n1;
    private double n2;
    private String operator;
}
