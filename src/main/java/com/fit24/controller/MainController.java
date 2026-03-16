package com.fit24.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import java.io.File;
import java.util.ArrayList;
import java.util.List;
import java.util.Arrays;
import java.util.stream.Collectors;

@Controller
public class MainController {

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
