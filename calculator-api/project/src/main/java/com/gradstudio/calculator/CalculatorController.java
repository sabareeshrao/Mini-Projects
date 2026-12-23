package com.gradstudio.calculator;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class CalculatorController {

    @GetMapping("/calculate")
    public double calculate(
            @RequestParam(name = "operation") String operation,
            @RequestParam(name = "a") double a,
            @RequestParam(name = "b") double b) {
        if (!Double.isFinite(a) || !Double.isFinite(b)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Use finite numbers");
        }
        double result = switch (operation) {
            case "add" -> a + b;
            case "subtract" -> a - b;
            case "multiply" -> a * b;
            case "divide" -> divide(a, b);
            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown operation");
        };
        if (!Double.isFinite(result)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Result is out of range");
        }
        return result;
    }

    private double divide(double a, double b) {
        if (b == 0.0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot divide by zero");
        }
        return a / b;
    }
}
