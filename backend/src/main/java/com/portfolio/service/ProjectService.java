package com.portfolio.service;

import com.portfolio.model.Project;
import com.portfolio.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    public List<Project> getAllProjects() {
        return projectRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Project> getFeaturedProjects() {
        return projectRepository.findByIsFeaturedTrue();
    }

    public Optional<Project> getProjectById(Long id) {
        return projectRepository.findById(id);
    }

    public Project createProject(Project project) {
        return projectRepository.save(project);
    }

    public Project updateProject(Long id, Project projectDetails) {
        return projectRepository.findById(id)
                .map(project -> {
                    project.setTitle(projectDetails.getTitle());
                    project.setDescription(projectDetails.getDescription());
                    project.setDetailedDescription(projectDetails.getDetailedDescription());
                    project.setTechnologiesUsed(projectDetails.getTechnologiesUsed());
                    project.setProjectUrl(projectDetails.getProjectUrl());
                    project.setGithubUrl(projectDetails.getGithubUrl());
                    project.setImageUrl(projectDetails.getImageUrl());
                    project.setStartDate(projectDetails.getStartDate());
                    project.setEndDate(projectDetails.getEndDate());
                    project.setIsFeatured(projectDetails.getIsFeatured());
                    project.setHighlights(projectDetails.getHighlights());
                    return projectRepository.save(project);
                })
                .orElseThrow(() -> new RuntimeException("Project not found"));
    }

    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }

    public long getProjectCount() {
        return projectRepository.count();
    }
}
