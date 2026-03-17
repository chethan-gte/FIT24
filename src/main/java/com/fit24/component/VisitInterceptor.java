package com.fit24.component;

import com.fit24.model.PageVisit;
import com.fit24.repository.PageVisitRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Component
public class VisitInterceptor implements HandlerInterceptor {

    @Autowired
    private PageVisitRepository pageVisitRepository;

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler)
            throws Exception {
        String uri = request.getRequestURI();

        // Only track page loads, ignore static assets and API calls
        if (uri.equals("/") || uri.startsWith("/membership-form") || uri.startsWith("/admin")) {
            if (!uri.contains(".")) { // Basic check for file extensions
                String ip = request.getHeader("X-Forwarded-For");
                if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
                    ip = request.getRemoteAddr();
                }

                String ua = request.getHeader("User-Agent");

                PageVisit visit = new PageVisit(ip, ua, uri);
                pageVisitRepository.save(visit);
            }
        }

        return true;
    }
}
