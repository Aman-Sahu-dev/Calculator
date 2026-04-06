package com.example.calculator.CalculatorApi;
import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "calculation")
public class Calculation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String expression;

    private double result;

    @JsonBackReference
    @ManyToOne
    @JoinColumn(name = "session_id")
    private Sessions session;

}
