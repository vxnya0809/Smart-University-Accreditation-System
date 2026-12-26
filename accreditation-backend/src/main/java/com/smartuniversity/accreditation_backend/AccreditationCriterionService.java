
package com.smartuniversity.accreditation_backend;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AccreditationCriterionService {

    private final AccreditationCriterionRepository repository;

    public AccreditationCriterionService(
            AccreditationCriterionRepository repository) {
        this.repository = repository;
    }

    public List<AccreditationCriterion> getAllCriteria() {
        return repository.findAll();
    }

    public Optional<AccreditationCriterion> getCriterionById(Long id) {
        return repository.findById(id);
    }

    public AccreditationCriterion addCriterion(
            AccreditationCriterion criterion) {
        return repository.save(criterion);
    }

    public AccreditationCriterion updateCriterion(
            Long id, AccreditationCriterion updatedCriterion) {

        AccreditationCriterion criterion = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Criterion not found"));

        criterion.setName(updatedCriterion.getName());
        criterion.setCategory(updatedCriterion.getCategory());
        criterion.setApplicability(updatedCriterion.getApplicability());
        criterion.setDepartment(updatedCriterion.getDepartment());
        criterion.setDescription(updatedCriterion.getDescription());
        criterion.setStatus(updatedCriterion.getStatus());

        return repository.save(criterion);
    }

    public void deleteCriterion(Long id) {
        repository.deleteById(id);
    }
}
