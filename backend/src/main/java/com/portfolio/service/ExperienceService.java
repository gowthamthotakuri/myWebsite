package com.portfolio.service;

import com.portfolio.model.Experience;
import com.portfolio.repository.ExperienceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ExperienceService {

    @Autowired
    private ExperienceRepository experienceRepository;

    public List<Experience> getAllExperience() {
        return experienceRepository.findAllByOrderByStartDateDesc();
    }

    public List<Experience> getCurrentExperience() {
        return experienceRepository.findByIsCurrentTrueOrderByStartDateDesc();
    }

    public Optional<Experience> getExperienceById(Long id) {
        return experienceRepository.findById(id);
    }

    public Experience createExperience(Experience experience) {
        return experienceRepository.save(experience);
    }

    public Experience updateExperience(Long id, Experience experienceDetails) {
        return experienceRepository.findById(id)
                .map(exp -> {
                    exp.setCompany(experienceDetails.getCompany());
                    exp.setPosition(experienceDetails.getPosition());
                    exp.setStartDate(experienceDetails.getStartDate());
                    exp.setEndDate(experienceDetails.getEndDate());
                    exp.setDescription(experienceDetails.getDescription());
                    exp.setAchievements(experienceDetails.getAchievements());
                    exp.setIsCurrent(experienceDetails.getIsCurrent());
                    exp.setLocation(experienceDetails.getLocation());
                    return experienceRepository.save(exp);
                })
                .orElseThrow(() -> new RuntimeException("Experience not found"));
    }

    public void deleteExperience(Long id) {
        experienceRepository.deleteById(id);
    }
}
