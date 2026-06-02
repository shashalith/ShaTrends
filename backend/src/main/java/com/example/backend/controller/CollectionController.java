package com.example.backend.controller;

import com.example.backend.dto.CollectionDto;
import com.example.backend.service.CollectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/collections")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CollectionController {

    private final CollectionService collectionService;

    @GetMapping
    public ResponseEntity<List<CollectionDto>> getAllCollections() {
        return ResponseEntity.ok(collectionService.getAllCollections());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CollectionDto> getCollectionById(@PathVariable Long id) {
        return ResponseEntity.ok(collectionService.getCollectionById(id));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<CollectionDto>> getCollectionsByCategory(@PathVariable String category) {
        return ResponseEntity.ok(collectionService.getCollectionsByCategory(category));
    }

    @PostMapping
    public ResponseEntity<CollectionDto> createCollection(@RequestBody CollectionDto collectionDto) {
        CollectionDto createdCollection = collectionService.createCollection(collectionDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdCollection);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CollectionDto> updateCollection(@PathVariable Long id, @RequestBody CollectionDto collectionDto) {
        return ResponseEntity.ok(collectionService.updateCollection(id, collectionDto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCollection(@PathVariable Long id) {
        collectionService.deleteCollection(id);
        return ResponseEntity.noContent().build();
    }
}
