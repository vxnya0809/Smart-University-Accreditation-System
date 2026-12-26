
package com.smartuniversity.accreditation_backend;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "http://localhost:4200")
public class DocumentController {

    private final DocumentService service;
    private final FileStorageService fileStorageService;

    public DocumentController(
        DocumentService service,
        FileStorageService fileStorageService) {
    this.service = service;
    this.fileStorageService = fileStorageService;
}

    @GetMapping
    public List<Document> getAllDocuments() {
        return service.getAllDocuments();
    }

    @GetMapping("/{id}")
    public Document getDocumentById(@PathVariable Long id) {
        return service.getDocumentById(id);
    }

    @PostMapping
    public Document addDocument(@RequestBody Document document) {
        return service.addDocument(document);
    }

    @PutMapping("/{id}")
    public Document updateDocument(
            @PathVariable Long id,
            @RequestBody Document document) {
        return service.updateDocument(id, document);
    }

    @DeleteMapping("/{id}")
    public String deleteDocument(@PathVariable Long id) {
        service.deleteDocument(id);
        return "Document deleted successfully";
    }

@PostMapping("/upload")
public Document uploadDocument(
        @RequestParam("file") MultipartFile file,
        @RequestParam("title") String title,
        @RequestParam("department") String department,
        @RequestParam("criterion") String criterion,
        @RequestParam("submissionDate") String submissionDate,
        @RequestParam("status") String status) {

    String storedFileName = fileStorageService.storeFile(file);

    Document document = new Document();

    document.setTitle(title);
    document.setDepartment(department);
    document.setCriterion(criterion);
    document.setFileName(file.getOriginalFilename());
    document.setStoredFileName(storedFileName);
    document.setSubmissionDate(
            java.time.LocalDate.parse(submissionDate)
    );
    document.setStatus(status);

    return service.addDocument(document);
}

@GetMapping("/download/{id}")
public ResponseEntity<byte[]> downloadDocument(@PathVariable Long id)
        throws IOException {

    Document document = service.getDocumentById(id);

    Path filePath = Paths.get("uploads")
            .toAbsolutePath()
            .normalize()
            .resolve(document.getStoredFileName());

    byte[] fileContent = Files.readAllBytes(filePath);

    return ResponseEntity.ok()
            .header(
                    "Content-Disposition",
                    "attachment; filename=\"" + document.getFileName() + "\""
            )
            .body(fileContent);
}


}
