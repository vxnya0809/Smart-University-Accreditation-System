

package com.smartuniversity.accreditation_backend;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DocumentService {

    private final DocumentRepository repository;

    public DocumentService(DocumentRepository repository) {
        this.repository = repository;
    }

    public List<Document> getAllDocuments() {
        return repository.findAll();
    }

    public Document getDocumentById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found"));
    }

    public Document addDocument(Document document) {
        return repository.save(document);
    }

    public Document updateDocument(Long id, Document updatedDocument) {
        Document document = getDocumentById(id);

        document.setTitle(updatedDocument.getTitle());
        document.setDepartment(updatedDocument.getDepartment());
        document.setCriterion(updatedDocument.getCriterion());
        document.setFileName(updatedDocument.getFileName());
        document.setStoredFileName(updatedDocument.getStoredFileName());
        document.setSubmissionDate(updatedDocument.getSubmissionDate());
        document.setStatus(updatedDocument.getStatus());

        return repository.save(document);
    }

    public void deleteDocument(Long id) {
        repository.deleteById(id);
    }
}
