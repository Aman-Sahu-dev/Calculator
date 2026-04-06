package com.example.calculator.CalculatorApi;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/calculator")
public class CalculatorApi {
    private final CalculationService calculationService;
    private final SessionService sessionService;
    public CalculatorApi(CalculationService calculationService,SessionService sessionService){
        this.calculationService = calculationService;
        this.sessionService = sessionService;
    }
    @PostMapping("/calculate/{sessionId}")
    public Calculation calculate(@PathVariable int sessionId , @RequestBody CalculationRequest request){
        Sessions session =  sessionService.getsessionByid(sessionId);
        return calculationService.perform(request.getN1(),request.getN2(),request.getOperator(),session);
    }
    @GetMapping("/allSessions")
    public List<Sessions> getAllSessions() {
        return sessionService.getAllSessions();
    }
    @GetMapping("/session/{sessionId}")
    public Sessions getSessionWithHistory(@PathVariable int sessionId) {
        return sessionService.getsessionByid(sessionId);
    }
    @PostMapping("/session")
    public Sessions createSesstion(){
        return sessionService.createSession();
    }

}
