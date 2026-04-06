package com.example.calculator.CalculatorApi;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import lombok.Data;


import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.*;
@Data
@Entity
@Table(name = "sessions")
public class Sessions {
    @Id
    @GeneratedValue(strategy =  GenerationType.IDENTITY)
    private int id;
    @Column(name = "created_at")
    private LocalDateTime timestamp;
    @JsonManagedReference
    @OneToMany(mappedBy = "session")
    private List<Calculation> calculations;
    @PrePersist
    public void Prepersist(){
        this.timestamp = LocalDateTime.now();
    }


}
