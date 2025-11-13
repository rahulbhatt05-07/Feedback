package com.example.feedback.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.example.feedback.model.Feedback;
import com.example.feedback.repository.FeedbackRepository;

@CrossOrigin(origins = "http://127.0.0.1:5500")  // allow frontend requests
@RestController
@RequestMapping("/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackRepository repo;

    // POST - save feedback
    @PostMapping
    public Feedback saveFeedback(@RequestBody Feedback feedback) {
        return repo.save(feedback);
    }

    // GET - get all feedbacks
    @GetMapping
    public List<Feedback> getAllFeedbacks() {
        return repo.findAll();
    }
}
