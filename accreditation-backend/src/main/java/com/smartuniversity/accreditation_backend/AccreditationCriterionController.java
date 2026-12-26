
package com.smartuniversity.accreditation_backend;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/criteria")
@CrossOrigin(origins = "http://localhost:4200")
public class AccreditationCriterionController {

    private final AccreditationCriterionService service;

    public AccreditationCriterionController(
            AccreditationCriterionService service) {
        this.service = service;
    }

    @GetMapping
    public List<AccreditationCriterion> getAllCriteria() {
        return service.getAllCriteria();
    }

    @GetMapping("/{id}")
    public AccreditationCriterion getCriterionById(
            @PathVariable Long id) {
        return service.getCriterionById(id)
                .orElseThrow(() ->
                        new RuntimeException("Criterion not found"));
    }

    @PostMapping
    public AccreditationCriterion addCriterion(
            @RequestBody AccreditationCriterion criterion) {
        return service.addCriterion(criterion);
    }

    @PutMapping("/{id}")
    public AccreditationCriterion updateCriterion(
            @PathVariable Long id,
            @RequestBody AccreditationCriterion criterion) {
        return service.updateCriterion(id, criterion);
    }

    @DeleteMapping("/{id}")
    public String deleteCriterion(@PathVariable Long id) {
        service.deleteCriterion(id);
        return "Criterion deleted successfully";
    }
}
