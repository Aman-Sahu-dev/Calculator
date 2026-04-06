package com.example.calculator.CalculatorApi;

import com.example.calculator.CalculatorApi.Calculation;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CalculationRepository extends JpaRepository<Calculation, Integer> {
}