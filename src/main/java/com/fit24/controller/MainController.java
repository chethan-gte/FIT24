package com.fit24.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RequestBody;
import com.fit24.model.User;
import com.fit24.model.Lead;
import org.springframework.beans.factory.annotation.Autowired;
import com.fit24.repository.UserRepository;
import com.fit24.repository.LeadRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Arrays;

import com.fit24.repository.PageVisitRepository;
import com.fit24.model.PageVisit;
import java.util.Map;
import java.util.HashMap;

@Controller
public class MainController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LeadRepository leadRepository;

    @Autowired
    private PageVisitRepository pageVisitRepository;

    @GetMapping("/")
    public String index() {
        return "index";
    }

    @GetMapping("/admin-login")
    public String adminLogin() {
        return "admin-login";
    }

    @GetMapping("/admin")
    public String adminDashboard() {
        return "admin-dashboard";
    }

    @GetMapping("/membership-form")
    public String adminRegister() {
        return "admin-register";
    }

    @GetMapping("/bmi-calculator")
    public String bmiCalculator() {
        return "bmi-calculator";
    }

    @PostMapping("/api/admin/register-user")
    @ResponseBody
    public String registerUser(@RequestBody User user) {
        userRepository.save(user);
        return "User registered successfully!";
    }

    @GetMapping("/api/admin/users")
    @ResponseBody
    public List<User> getRegisteredUsers() {
        return userRepository.findAllByOrderByRegistrationDateDesc();
    }

    @PostMapping("/api/leads")
    @ResponseBody
    public String saveLead(@RequestBody Lead lead) {
        leadRepository.save(lead);
        return "Lead saved successfully!";
    }

    @GetMapping("/api/admin/leads")
    @ResponseBody
    public List<Lead> getLeads() {
        return leadRepository.findAllByOrderByRegistrationDateDesc();
    }

    @GetMapping("/api/admin/analytics")
    @ResponseBody
    public Map<String, Object> getAnalytics() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalVisits", pageVisitRepository.countHomeVisits());
        stats.put("uniqueVisitors", pageVisitRepository.countUniqueVisitors());
        stats.put("recentVisits", pageVisitRepository.findTop10RecentHomeVisits());
        return stats;
    }

    @GetMapping("/api/gallery-images")
    @ResponseBody
    public List<String> getGalleryImages() {
        try {
            // In a real Spring Boot app, the static resources are usually in the classpath.
            // For simplicity and since we are in a dev environment, we'll look at the
            // filesystem path
            // or just return a hardcoded list if the filesystem logic is too brittle in
            // this environment.
            // However, a better way is to use ResourcePatternResolver.

            return Arrays.asList(
                    "gym-img1.jpeg", "gym-img2.jpeg", "gym-img3.jpeg",
                    "gym-img4.jpeg", "gym-img5.jpeg", "gym-img6.jpeg",
                    "gym-img7.jpeg", "gym-img8.jpeg", "gym-img9.jpeg");
        } catch (Exception e) {
            return new ArrayList<>();
        }
    }
}
