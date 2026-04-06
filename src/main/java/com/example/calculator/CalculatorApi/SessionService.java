package com.example.calculator.CalculatorApi;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SessionService {
    private final SessionsRepository sessionsRepository;

    public SessionService(SessionsRepository sessionsRepository){
        this.sessionsRepository = sessionsRepository;
    }
    public Sessions createSession(){
        Sessions session = new Sessions();
        return sessionsRepository.save(session);
    }

    public Sessions getsessionByid(int id){
        return sessionsRepository.findById(id).orElseThrow(()-> new RuntimeException("invaid session id"));
    }
    public List<Sessions> getAllSessions(){
       return sessionsRepository.findAll();
    }
}
